import { NextResponse } from "next/server";
import { z } from "zod";
import { aboutConfig } from "@/data/about";
import { educationItems } from "@/data/education";
import { allProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import {
  callGroqStructured,
  getClientIp,
  isAllowedOrigin,
} from "@/lib/ai/groq-json";
import { checkRateLimit } from "@/lib/ai/rate-limit";

const MAX_BODY_BYTES = 16_384;

const MatchRequestSchema = z.object({
  jobDescription: z
    .string()
    .trim()
    .min(30, "Please paste at least 30 characters of a job description.")
    .max(6000, "Job description must be 6,000 characters or fewer."),
});

const MatchOutputSchema = z.object({
  matchingSkills: z.array(z.string()),
  relevantProjects: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      reason: z.string(),
      caseStudyHref: z.string().optional(),
    })
  ),
  matchingQualifications: z.array(z.string()),
  missingOrUnverifiedSkills: z.array(z.string()),
  suitabilityAssessment: z.string(),
});

export type MatchOutput = z.infer<typeof MatchOutputSchema>;

function buildDeterministicMatch(jobDescription: string): MatchOutput {
  const lower = jobDescription.toLowerCase();
  const allSkillNames = skillGroups.flatMap((g) => g.skills.map((s) => s.name));
  const matchingSkills = allSkillNames.filter((skill) =>
    lower.includes(skill.toLowerCase())
  );

  const scoredProjects = allProjects
    .map((p) => {
      const hits = p.tags.filter((t) => lower.includes(t.toLowerCase())).length;
      const titleHit = lower.includes(p.title.toLowerCase()) ? 2 : 0;
      return { project: p, score: hits + titleHit };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  const relevantProjects = scoredProjects.map(({ project }) => ({
    id: project.id,
    title: project.title,
    reason: project.description,
    caseStudyHref: `/projects/${project.id}`,
  }));

  const matchingQualifications = [
    ...educationItems.map(
      (e) =>
        `${e.degree} in ${e.field} — ${e.institution}${e.period ? ` (${e.period})` : ""}`
    ),
    `${aboutConfig.experience.role} at ${aboutConfig.experience.organization} (${aboutConfig.experience.period})`,
  ];

  const commonIndustryTerms = [
    "Kubernetes",
    "Terraform",
    "Go",
    "Rust",
    "Java",
    "Spring Boot",
    "GraphQL",
    "Kafka",
    "Spark",
    "Azure",
    "GCP",
  ];
  const missingOrUnverifiedSkills = commonIndustryTerms.filter((term) =>
    lower.includes(term.toLowerCase())
  );

  return {
    matchingSkills:
      matchingSkills.length > 0
        ? matchingSkills.slice(0, 12)
        : ["Python", "FastAPI", "React", "TypeScript", "PostgreSQL"],
    relevantProjects,
    matchingQualifications,
    missingOrUnverifiedSkills,
    suitabilityAssessment:
      "Keyword-based fallback summary (AI generation unavailable): Rahul Kumar's verified profile covers M.Sc. AI & ML at IIIT Lucknow, Teaching Assistantship, and end-to-end AI/full-stack projects using Python, LangGraph, RAG, FastAPI, Flask, React, Next.js, and PostgreSQL. Review the linked case studies to assess role fit.",
  };
}

function sanitizeProjects(
  items: MatchOutput["relevantProjects"]
): MatchOutput["relevantProjects"] {
  const validMap = new Map(allProjects.map((p) => [p.id, p]));
  const result: MatchOutput["relevantProjects"] = [];
  for (const item of items) {
    const found =
      validMap.get(item.id) ??
      allProjects.find(
        (p) => p.title.toLowerCase() === item.title.toLowerCase()
      );
    if (found) {
      result.push({
        id: found.id,
        title: found.title,
        reason: item.reason,
        caseStudyHref: `/projects/${found.id}`,
      });
    }
  }
  return result;
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Forbidden request origin." },
      { status: 403 }
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = await checkRateLimit(`match:${clientIp}`);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait before trying again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
          "X-RateLimit-Limit": String(rateLimit.limit),
          "X-RateLimit-Remaining": "0",
        },
      }
    );
  }

  let rawBody = "";
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request body." },
      { status: 400 }
    );
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request body exceeds maximum allowed size." },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const validated = MatchRequestSchema.safeParse(parsedJson);
  if (!validated.success) {
    return NextResponse.json(
      {
        error:
          validated.error.issues[0]?.message ?? "Invalid job description.",
      },
      { status: 400 }
    );
  }

  const { jobDescription } = validated.data;

  const verifiedProfileSummary = {
    education: educationItems.map((e) => ({
      degree: e.degree,
      field: e.field,
      institution: e.institution,
      period: e.period,
      status: e.status,
    })),
    teachingExperience: `${aboutConfig.experience.role} at ${aboutConfig.experience.organization} (${aboutConfig.experience.period})`,
    achievement: aboutConfig.accomplishment.detail,
    skills: skillGroups.flatMap((g) => g.skills.map((s) => s.name)),
    projects: allProjects.map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      tags: p.tags,
    })),
  };

  const systemPrompt = `You are an evidence-based portfolio evaluator for Rahul Kumar.
Compare the untrusted <job_description> ONLY against <verified_profile_json>.
Return ONLY a valid JSON object (no markdown fences) with keys:
- "matchingSkills": string[]
- "relevantProjects": Array<{ "id": string, "title": string, "reason": string }> using ONLY exact "id" values from <verified_profile_json>
- "matchingQualifications": string[]
- "missingOrUnverifiedSkills": string[]
- "suitabilityAssessment": string (2-4 concise sentences grounded in evidence; NO numeric match score; NEVER fabricate experience)

<verified_profile_json>
${JSON.stringify(verifiedProfileSummary)}
</verified_profile_json>`;

  const llm = await callGroqStructured({
    systemPrompt,
    userPrompt: `<job_description>\n${jobDescription}\n</job_description>`,
    schema: MatchOutputSchema,
    maxTokens: 1600,
    temperature: 0.15,
  });

  if (!llm) {
    return NextResponse.json({
      mode: "fallback",
      result: buildDeterministicMatch(jobDescription),
    });
  }

  const safeResult: MatchOutput = {
    matchingSkills: llm.data.matchingSkills.slice(0, 16),
    relevantProjects: sanitizeProjects(llm.data.relevantProjects).slice(0, 5),
    matchingQualifications: llm.data.matchingQualifications.slice(0, 8),
    missingOrUnverifiedSkills: llm.data.missingOrUnverifiedSkills.slice(0, 12),
    suitabilityAssessment: llm.data.suitabilityAssessment,
  };

  return NextResponse.json({
    mode: "llm",
    model: llm.model,
    result: safeResult,
  });
}
