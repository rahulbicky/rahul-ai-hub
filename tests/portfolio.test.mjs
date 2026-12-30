import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();

function readProjectFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

test("required public assets exist on disk", () => {
  const requiredFiles = [
    "public/resume/Rahul_Kumar_Resume.pdf",
    "public/images/rahul-professional.webp",
    "public/images/iiit-lucknow-campus.jpg",
    "public/images/iiit-lucknow-logo.png",
    "public/images/chat-background.webp",
    "public/google4078945a3c29b048.html",
  ];

  for (const rel of requiredFiles) {
    assert.equal(
      fs.existsSync(path.join(ROOT, rel)),
      true,
      `Missing required asset: ${rel}`
    );
  }
});

test("all project screenshot paths in src/data/projects.ts exist in public/", () => {
  const projectsSrc = readProjectFile("src/data/projects.ts");
  const matches = [...projectsSrc.matchAll(/src:\s*"(\/images\/projects\/[^"]+)"/g)];
  assert.ok(matches.length >= 5, "Expected at least 5 project screenshots");

  for (const match of matches) {
    const publicRel = `public${match[1]}`;
    assert.equal(
      fs.existsSync(path.join(ROOT, publicRel)),
      true,
      `Broken project screenshot path: ${publicRel}`
    );
  }
});

test("verified social links and academic profile rules are intact", () => {
  const siteSrc = readProjectFile("src/data/site.ts");
  const academicSrc = readProjectFile("src/data/academic-profile.ts");
  const eduSrc = readProjectFile("src/data/education.ts");
  const aboutSrc = readProjectFile("src/data/about.ts");

  assert.match(siteSrc, /https:\/\/github\.com\/rahulbicky/);
  assert.match(siteSrc, /https:\/\/www\.linkedin\.com\/in\/rahul-kumar-a50438381\//);
  assert.match(siteSrc, /https:\/\/leetcode\.com\/u\/rahulbicky_123\//);
  assert.match(academicSrc, /https:\/\/www\.instagram\.com\/rahulbicky18\//);
  assert.match(academicSrc, /https:\/\/www\.facebook\.com\/rahul\.kumar\.382703\//);
  assert.match(eduSrc, /id:\s*"bsc-mathematics"[\s\S]*?period:\s*null/);
  assert.ok(
    !aboutSrc.includes("1123") && !aboutSrc.includes("12,079"),
    "Removed AIR rank text must not reappear in about.ts"
  );
});

test("AskRahulAI lazy-loads drawer and AskRahulAIDrawer retains scroll-chaining protection", () => {
  const launcherSrc = readProjectFile("src/components/chat/AskRahulAI.tsx");
  const drawerSrc = readProjectFile("src/components/chat/AskRahulAIDrawer.tsx");
  assert.match(launcherSrc, /dynamic\(/);
  assert.match(drawerSrc, /overscroll-y-contain/);
  assert.match(drawerSrc, /overscroll-contain/);
  assert.match(drawerSrc, /addEventListener\("wheel",\s*handleWheel,\s*\{\s*passive:\s*false\s*\}\)/);
});

test("knowledge base integrates academicProfileConfig and prompt allows /profile links", () => {
  const kbSrc = readProjectFile("src/lib/ai/knowledge-base.ts");
  const promptSrc = readProjectFile("src/lib/ai/prompt.ts");
  assert.match(kbSrc, /academicProfileConfig/);
  assert.match(kbSrc, /academic-website-profile/);
  assert.match(promptSrc, /\/profile/);
});

test("prompt injection patterns and Markdown URL sanitization rules are enforced", () => {
  const promptSrc = readProjectFile("src/lib/ai/prompt.ts");
  const drawerSrc = readProjectFile("src/components/chat/AskRahulAIDrawer.tsx");
  const blogSrc = readProjectFile("src/app/profile/blogs/[slug]/page.tsx");

  assert.match(promptSrc, /detectPromptInjectionAttempt/);
  assert.match(promptSrc, /ignore\\s\+\(all\\s\+\)\?\(previous\|above\|prior\)\\s\+instructions/);
  assert.match(drawerSrc, /function isSafeHref/);
  assert.match(blogSrc, /function isSafeMarkdownHref/);
  assert.ok(!drawerSrc.includes("dangerouslySetInnerHTML"));
  assert.ok(!blogSrc.includes("dangerouslySetInnerHTML"));
});

test("security headers include resume cache-control and enforced CSP", () => {
  const nextCfg = readProjectFile("next.config.ts");
  assert.match(nextCfg, /\/resume\/:path\*/);
  assert.match(nextCfg, /no-cache, must-revalidate/);
  assert.match(nextCfg, /Content-Security-Policy/);
});

test("robots.ts disallows /profile/admin and /api/ and sitemap.ts covers academic routes", () => {
  const robotsSrc = readProjectFile("src/app/robots.ts");
  const sitemapSrc = readProjectFile("src/app/sitemap.ts");

  assert.match(robotsSrc, /\/profile\/admin/);
  assert.match(robotsSrc, /\/api\//);
  for (const route of [
    "/recruiter",
    "/recruiter/match",
    "/playground",
    "/lab",
    "/explore",
    "/profile",
    "/profile/about",
    "/profile/research",
    "/profile/projects",
    "/profile/blogs",
    "/profile/gallery",
    "/profile/contact",
  ]) {
    assert.ok(sitemapSrc.includes(route), `Sitemap missing route: ${route}`);
  }
});

test("new platform routes and AI Resume Matcher security controls exist", () => {
  const matchApi = readProjectFile("src/app/api/recruiter/match/route.ts");
  const labSrc = readProjectFile("src/app/lab/page.tsx");
  const exploreSrc = readProjectFile("src/components/explore/KnowledgeGraphClient.tsx");
  const paletteSrc = readProjectFile("src/components/layout/CommandPaletteModal.tsx");

  assert.match(matchApi, /MatchRequestSchema/);
  assert.match(matchApi, /MatchOutputSchema/);
  assert.match(matchApi, /checkRateLimit/);
  assert.match(matchApi, /MAX_BODY_BYTES/);
  assert.match(labSrc, /Completed &amp; Verified Experiments/);
  assert.match(exploreSrc, /Accessible Text/);
  assert.match(paletteSrc, /Global Command Palette/);
});

test("AI Playground exposes all 7 experiments and /api/playground validates inputs", () => {
  const dashSrc = readProjectFile("src/components/playground/PlaygroundDashboard.tsx");
  const apiSrc = readProjectFile("src/app/api/playground/route.ts");
  const rlSrc = readProjectFile("src/components/playground/RLGridworldExperiment.tsx");
  const groqJsonSrc = readProjectFile("src/lib/ai/groq-json.ts");

  for (const id of [
    "sentiment",
    "claim",
    "rag",
    "multi-agent",
    "rl-gridworld",
    "summarizer",
    "prompt-lab",
  ]) {
    assert.ok(dashSrc.includes(id), `Playground missing experiment: ${id}`);
  }
  assert.match(apiSrc, /PlaygroundRequestSchema/);
  assert.match(apiSrc, /checkRateLimit/);
  assert.match(apiSrc, /MAX_BODY_BYTES/);
  assert.match(rlSrc, /Browser-Side Q-Learning/);
  assert.match(groqJsonSrc, /callGroqStructured/);
});

test("Ask Rahul AI supports Recruiter and Technical modes and case studies include System Card", () => {
  const drawerSrc = readProjectFile("src/components/chat/AskRahulAIDrawer.tsx");
  const chatApiSrc = readProjectFile("src/app/api/chat/route.ts");
  const promptSrc = readProjectFile("src/lib/ai/prompt.ts");
  const caseStudySrc = readProjectFile("src/app/projects/[slug]/page.tsx");

  assert.match(drawerSrc, /assistantMode/);
  assert.match(drawerSrc, /TECHNICAL_QUESTIONS/);
  assert.match(chatApiSrc, /assistantMode/);
  assert.match(promptSrc, /ACTIVE MODE — TECHNICAL/);
  assert.match(caseStudySrc, /Compact System Card Strip/);
});

test("projects data includes Rahul AI Hub and upgraded E-Commerce Intelligence Platform", () => {
  const projSrc = readProjectFile("src/data/projects.ts");
  assert.match(projSrc, /id:\s*"rahul-ai-hub"/);
  assert.match(projSrc, /AI-Powered E-Commerce Intelligence Platform/);
  assert.match(projSrc, /19\.48% daily WAPE/);
});
