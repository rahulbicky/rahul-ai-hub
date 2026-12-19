# Academic Website Manual Editing Guide (`/profile`)

All personal, academic, research, project, blog, and gallery content is centralized in `src/data/` so you can update the website in one place without duplicating data across pages.

---

## 1. Quick Reference Map

| What you want to change | File | Field / Export |
| --- | --- | --- |
| Name, photo, résumé PDF, GitHub/LinkedIn/LeetCode/email, IIITL logo | `src/data/site.ts` | `siteConfig` |
| Position, department, programme, duration, intro, career objective, last updated | `src/data/academic-profile.ts` | `academicProfileConfig` |
| Additional social links (Instagram, Facebook, X, YouTube, Scholar, ResearchGate, ORCID) | `src/data/academic-profile.ts` | `academicProfileConfig.socialPlatforms` |
| Latest Updates (up to 3 shown on `/profile` homepage) | `src/data/academic-profile.ts` | `academicProfileConfig.latestUpdates` |
| Research Interest tags | `src/data/academic-profile.ts` | `academicProfileConfig.researchInterests` |
| Publications & Public Academic Documents (PDFs) | `src/data/academic-profile.ts` | `publications`, `academicDocuments` |
| Blog Articles (Markdown) | `src/data/academic-profile.ts` | `academicProfileConfig.blogPosts` |
| Photo Gallery | `src/data/academic-profile.ts` | `academicProfileConfig.galleryItems` |
| Certifications | `src/data/academic-profile.ts` | `academicProfileConfig.certifications` |
| About Me paragraphs, Teaching Assistant experience, IIT JAM 2025 achievement | `src/data/about.ts` | `aboutConfig` |
| Education (M.Sc. IIIT Lucknow & B.Sc. Dumka) | `src/data/education.ts` | `educationItems` |
| Projects (title, screenshots, problem, solution, GitHub, live demo URL) | `src/data/projects.ts` | `allProjects` |
| Technical Skills | `src/data/skills.ts` | `skillGroups` |
| Research Explorations | `src/data/research.ts` | `researchItems` |

---

## 2. How to Add Social Media Links

Open `src/data/academic-profile.ts` and find `socialPlatforms`. Any entry with an empty `href: ""` is automatically hidden. Paste your verified URL into `href`, for example:

```ts
{
  id: "googleScholar",
  label: "Google Scholar",
  href: "https://scholar.google.com/citations?user=YOUR_ID",
  external: true,
},
```

---

## 3. How to Add a Blog Post

Open `src/data/academic-profile.ts` and add an entry to `blogPosts`. Keep `published: false` while drafting; set `published: true` to make it visible on `/profile/blogs` and included in `/sitemap.xml`:

```ts
{
  slug: "claim-verification-in-rag",
  title: "Claim Verification in Multi-Agent RAG Systems",
  summary: "How deterministic URL and numerical checks reduce LLM hallucinations.",
  category: "Generative AI",
  publishedAt: "2026-12-20",
  updatedAt: "2026-12-20",
  readingTime: "5 min read",
  published: true,
  content: "## Introduction\n\nWrite your Markdown article here...",
}
```

---

## 4. How to Add Gallery Photos

1. Save your image inside `public/images/gallery/` (e.g., `public/images/gallery/seminar-2026.jpg`).
2. Add an entry to `galleryItems` in `src/data/academic-profile.ts` with `approved: true`.

---

## 5. How to Add a Live Demo URL to a Project

Open `src/data/projects.ts`, locate the project, and set `demoUrl: "https://your-live-app.vercel.app"`. It will automatically appear in the **"Try My Applications"** section on `/profile/projects` with a **Launch Application** button.

---

## 6. How to Replace Your Photo or Résumé

- **Profile photo:** Replace `public/images/profile-portrait.png` (or update `siteConfig.profileImage` in `src/data/site.ts`).
- **Campus photo:** Replace `public/images/iiit-lucknow-campus.jpg` (or update `academicProfileConfig.campusImage`).
- **Résumé PDF:** Replace `public/resume/Rahul_Kumar_Resume.pdf` (both `/` and `/profile` use this file).
