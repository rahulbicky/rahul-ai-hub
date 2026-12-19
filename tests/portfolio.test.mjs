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
    "public/images/profile-portrait.png",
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

test("AskRahulAI retains scroll-chaining protection", () => {
  const chatSrc = readProjectFile("src/components/chat/AskRahulAI.tsx");
  assert.match(chatSrc, /overscroll-y-contain/);
  assert.match(chatSrc, /overscroll-contain/);
  assert.match(chatSrc, /addEventListener\("wheel",\s*handleWheel,\s*\{\s*passive:\s*false\s*\}\)/);
});

test("robots.ts disallows /profile/admin and /api/ and sitemap.ts covers academic routes", () => {
  const robotsSrc = readProjectFile("src/app/robots.ts");
  const sitemapSrc = readProjectFile("src/app/sitemap.ts");

  assert.match(robotsSrc, /\/profile\/admin/);
  assert.match(robotsSrc, /\/api\//);
  for (const route of [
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
