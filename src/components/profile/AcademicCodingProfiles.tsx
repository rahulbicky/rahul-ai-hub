import { ExternalLink, GitBranch, Star } from "lucide-react";
import { GitHubIcon, LeetCodeIcon } from "@/components/ui/SocialIcons";
import { academicProfileConfig } from "@/data/academic-profile";
import { fetchGitHubActivity, fetchLeetCodeStats } from "@/lib/coding-stats";

/**
 * Server-rendered Coding Profiles section for /profile, reusing verified
 * cached server-side fetchers for GitHub and LeetCode with graceful fallbacks.
 */
export async function AcademicCodingProfiles() {
  const [github, leetcode] = await Promise.all([
    fetchGitHubActivity(),
    fetchLeetCodeStats(),
  ]);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* GitHub Profile Card */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B] text-white">
                <GitHubIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B132B]">
                  GitHub (@{github.username})
                </h3>
                <p className="text-xs text-slate-600">
                  Open-source &amp; Academic Repositories
                </p>
              </div>
            </div>
            <a
              href={academicProfileConfig.socials.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B132B] transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
            >
              <span>Visit</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {github.available ? (
            <>
              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                  <p className="text-lg font-bold text-[#0B132B]">
                    {github.publicRepos ?? "—"}
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    Public Repos
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                  <p className="text-lg font-bold text-[#0B132B]">
                    {github.followers ?? "—"}
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    Followers
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                  <p className="text-lg font-bold text-[#0B132B]">
                    {github.topLanguages.length}
                  </p>
                  <p className="text-[11px] font-medium text-slate-600">
                    Languages
                  </p>
                </div>
              </div>

              {github.topLanguages.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {github.topLanguages.slice(0, 6).map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-700"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              )}

              {github.recentRepos.length > 0 && (
                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {github.recentRepos.slice(0, 3).map((repo) => (
                    <li key={repo.name}>
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs transition-colors hover:bg-slate-50"
                      >
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B132B]">
                          <GitBranch className="h-3.5 w-3.5 text-[#FF7900]" />
                          {repo.name}
                        </span>
                        <span className="inline-flex items-center gap-2 text-slate-500">
                          {repo.language && <span>{repo.language}</span>}
                          <span className="inline-flex items-center gap-0.5">
                            <Star className="h-3 w-3 text-[#FF7900]" />
                            {repo.stars}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <p className="mt-4 text-sm text-slate-600">
              View public repositories, AI/ML research code, and full-stack
              projects directly on GitHub.
            </p>
          )}
        </div>
      </div>

      {/* LeetCode Profile Card */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B] text-[#FF7900]">
                <LeetCodeIcon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0B132B]">
                  LeetCode (@{leetcode.username})
                </h3>
                <p className="text-xs text-slate-600">
                  Data Structures &amp; Algorithmic Problem Solving
                </p>
              </div>
            </div>
            <a
              href={academicProfileConfig.socials.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#0B132B] transition-colors hover:border-[#FF7900] hover:text-[#FF7900]"
            >
              <span>Visit</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {leetcode.available ? (
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-[#FF7900]/30 bg-orange-50/70 p-3 text-center">
                <p className="text-lg font-bold text-[#0B132B]">
                  {leetcode.totalSolved}
                </p>
                <p className="text-[11px] font-semibold text-[#c25900]">
                  Total Solved
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                <p className="text-lg font-bold text-emerald-700">
                  {leetcode.easySolved}
                </p>
                <p className="text-[11px] font-medium text-slate-600">Easy</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                <p className="text-lg font-bold text-amber-700">
                  {leetcode.mediumSolved}
                </p>
                <p className="text-[11px] font-medium text-slate-600">Medium</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                <p className="text-lg font-bold text-rose-700">
                  {leetcode.hardSolved}
                </p>
                <p className="text-[11px] font-medium text-slate-600">Hard</p>
              </div>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600">
              Live LeetCode statistics are temporarily unavailable. Visit the
              official profile to view problem-solving submissions and coding
              practice.
            </p>
          )}
        </div>

        <p className="mt-5 border-t border-slate-100 pt-3 text-xs text-slate-500">
          Verified public profile:{" "}
          <a
            href={academicProfileConfig.socials.leetcodeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#0B132B] underline decoration-[#FF7900]/60 underline-offset-2 hover:text-[#FF7900]"
          >
            leetcode.com/u/{leetcode.username}
          </a>
        </p>
      </div>
    </div>
  );
}
