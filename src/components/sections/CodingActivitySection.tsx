import { ArrowUpRight, Code2, GitFork, Star } from "lucide-react";
import { FadeIn } from "@/components/motion/FadeIn";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GitHubIcon, LeetCodeIcon } from "@/components/ui/SocialIcons";
import type { GitHubActivityData, LeetCodeStatsData } from "@/lib/coding-stats";

interface CodingActivitySectionProps {
  github: GitHubActivityData;
  leetcode: LeetCodeStatsData;
}

/**
 * Combined Coding & Development Activity section displaying live cached
 * GitHub and LeetCode stats with graceful fallback cards if unavailable.
 */
export function CodingActivitySection({
  github,
  leetcode,
}: CodingActivitySectionProps) {
  return (
    <section id="coding-activity" className="relative py-14 sm:py-18">
      <Container className="space-y-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Coding & Development Activity"
            title="Open-Source Engineering & Problem Solving"
            description="Public GitHub repository activity and LeetCode Data Structures & Algorithms progress."
          />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* GitHub Activity Card */}
          <FadeIn className="lg:col-span-7" delay={0.05}>
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white">
                      <GitHubIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        GitHub Activity
                      </h3>
                      <p className="font-mono text-xs text-slate-400">
                        @{github.username}
                      </p>
                    </div>
                  </div>

                  <a
                    href={github.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#FF7900]/60 hover:text-[#FF7900]"
                  >
                    <span>Visit GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {github.available ? (
                  <>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                        <p className="font-mono text-[10px] uppercase text-slate-400">
                          Public Repos
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                          {github.publicRepos ?? "—"}
                        </p>
                      </div>
                      <div className="rounded-xl border border-white/8 bg-white/[0.02] p-3">
                        <p className="font-mono text-[10px] uppercase text-slate-400">
                          Followers
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                          {github.followers ?? "—"}
                        </p>
                      </div>
                      <div className="col-span-2 rounded-xl border border-white/8 bg-white/[0.02] p-3 sm:col-span-1">
                        <p className="font-mono text-[10px] uppercase text-slate-400">
                          Top Languages
                        </p>
                        <p className="mt-1 truncate text-xs font-medium text-[#FF7900]">
                          {github.topLanguages.slice(0, 3).join(", ") || "Python"}
                        </p>
                      </div>
                    </div>

                    {github.recentRepos.length > 0 && (
                      <div className="space-y-2.5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          Recently Updated Repositories
                        </p>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {github.recentRepos.map((repo) => (
                            <a
                              key={repo.name}
                              href={repo.htmlUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex flex-col justify-between rounded-xl border border-white/8 bg-white/[0.02] p-3.5 transition-colors hover:border-[#FF7900]/45"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate text-xs font-semibold text-white group-hover:text-[#FF7900]">
                                    {repo.name}
                                  </span>
                                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-[#FF7900]" />
                                </div>
                                {repo.description && (
                                  <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
                                    {repo.description}
                                  </p>
                                )}
                              </div>
                              <div className="mt-2.5 flex items-center gap-3 font-mono text-[10px] text-slate-400">
                                {repo.language && (
                                  <span className="text-cyan-300">
                                    {repo.language}
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-1">
                                  <Star className="h-3 w-3" />
                                  {repo.stars}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-5 text-xs text-slate-400">
                    <GitFork className="mb-2 h-5 w-5 text-[#FF7900]" />
                    Live GitHub repository metrics are temporarily unavailable.
                    You can inspect all public repositories directly on GitHub.
                  </div>
                )}
              </div>
            </div>
          </FadeIn>

          {/* LeetCode Profile & Problem Solving Card */}
          <FadeIn className="lg:col-span-5" delay={0.1}>
            <div className="glass-panel flex h-full flex-col justify-between rounded-2xl border border-white/10 p-6">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF7900]/40 bg-[#FF7900]/12 text-[#FF7900]">
                      <LeetCodeIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        LeetCode
                      </h3>
                      <p className="font-mono text-xs text-slate-400">
                        @{leetcode.username}
                      </p>
                    </div>
                  </div>

                  <a
                    href={leetcode.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF7900] to-[#FF4D00] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
                  >
                    <span>Visit Profile</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                {leetcode.available && leetcode.totalSolved !== null ? (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-[#FF7900]/30 bg-[#FF7900]/[0.06] p-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF7900]">
                        Total Problems Solved
                      </p>
                      <div className="mt-1 flex items-baseline justify-between">
                        <span className="text-3xl font-bold text-white">
                          {leetcode.totalSolved}
                        </span>
                        {leetcode.ranking && (
                          <span className="font-mono text-xs text-slate-300">
                            Rank #{leetcode.ranking.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/[0.06] p-3 text-center">
                        <p className="font-mono text-[10px] uppercase text-emerald-300">
                          Easy
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                          {leetcode.easySolved ?? 0}
                        </p>
                      </div>
                      <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.06] p-3 text-center">
                        <p className="font-mono text-[10px] uppercase text-amber-300">
                          Medium
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                          {leetcode.mediumSolved ?? 0}
                        </p>
                      </div>
                      <div className="rounded-xl border border-rose-400/25 bg-rose-400/[0.06] p-3 text-center">
                        <p className="font-mono text-[10px] uppercase text-rose-300">
                          Hard
                        </p>
                        <p className="mt-1 text-xl font-bold text-white">
                          {leetcode.hardSolved ?? 0}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/12 bg-white/[0.02] p-5 text-xs text-slate-400">
                    <Code2 className="mb-2 h-5 w-5 text-[#FF7900]" />
                    Live LeetCode problem counts are temporarily unavailable.
                    Visit the profile directly to view solved problems and
                    submissions.
                  </div>
                )}
              </div>

              <p className="mt-5 border-t border-white/8 pt-4 text-xs text-slate-400">
                Focused on Data Structures, Algorithms, Dynamic Programming, and
                Graph problem solving in Python &amp; C.
              </p>
            </div>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
