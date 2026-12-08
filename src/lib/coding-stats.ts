export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  updatedAt: string;
}

export interface GitHubActivityData {
  available: boolean;
  username: string;
  profileUrl: string;
  publicRepos: number | null;
  followers: number | null;
  topLanguages: string[];
  recentRepos: GitHubRepoSummary[];
}

export interface LeetCodeStatsData {
  available: boolean;
  username: string;
  profileUrl: string;
  totalSolved: number | null;
  easySolved: number | null;
  mediumSolved: number | null;
  hardSolved: number | null;
  ranking: number | null;
}

const GITHUB_USERNAME = "rahulbicky";
const LEETCODE_USERNAME = "rahulbicky_123";

/**
 * Fetches public GitHub profile and recent repositories server-side with caching.
 * Never exposes any token to the client; falls back gracefully on error.
 */
export async function fetchGitHubActivity(): Promise<GitHubActivityData> {
  const fallback: GitHubActivityData = {
    available: false,
    username: GITHUB_USERNAME,
    profileUrl: `https://github.com/${GITHUB_USERNAME}`,
    publicRepos: null,
    followers: null,
    topLanguages: [],
    recentRepos: [],
  };

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "Rahul-Portfolio-App",
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(6000),
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=10`,
        {
          headers,
          next: { revalidate: 3600 },
          signal: AbortSignal.timeout(6000),
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return fallback;
    }

    const userJson = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
      html_url?: string;
    };
    const reposJson = (await reposRes.json()) as Array<{
      name: string;
      description: string | null;
      html_url: string;
      language: string | null;
      stargazers_count?: number;
      updated_at: string;
      fork?: boolean;
    }>;

    const nonForks = reposJson.filter((r) => !r.fork);
    const langCounts = new Map<string, number>();
    for (const repo of nonForks) {
      if (repo.language) {
        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
      }
    }

    const topLanguages = [...langCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([lang]) => lang);

    const recentRepos: GitHubRepoSummary[] = nonForks.slice(0, 4).map((r) => ({
      name: r.name,
      description: r.description,
      htmlUrl: r.html_url,
      language: r.language,
      stars: r.stargazers_count ?? 0,
      updatedAt: r.updated_at,
    }));

    return {
      available: true,
      username: GITHUB_USERNAME,
      profileUrl: userJson.html_url || fallback.profileUrl,
      publicRepos: userJson.public_repos ?? null,
      followers: userJson.followers ?? null,
      topLanguages,
      recentRepos,
    };
  } catch {
    return fallback;
  }
}

/**
 * Fetches public LeetCode solved-problem statistics via LeetCode's public GraphQL API
 * with 1-hour caching and graceful fallback if unavailable.
 */
export async function fetchLeetCodeStats(): Promise<LeetCodeStatsData> {
  const fallback: LeetCodeStatsData = {
    available: false,
    username: LEETCODE_USERNAME,
    profileUrl: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
    totalSolved: null,
    easySolved: null,
    mediumSolved: null,
    hardSolved: null,
    ranking: null,
  };

  try {
    const res = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://leetcode.com",
        "User-Agent": "Mozilla/5.0",
      },
      body: JSON.stringify({
        query: `
          query userProblemsSolved($username: String!) {
            matchedUser(username: $username) {
              username
              profile {
                ranking
              }
              submitStatsGlobal {
                acSubmissionNum {
                  difficulty
                  count
                }
              }
            }
          }
        `,
        variables: { username: LEETCODE_USERNAME },
      }),
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      return fallback;
    }

    const json = (await res.json()) as {
      data?: {
        matchedUser?: {
          profile?: { ranking?: number };
          submitStatsGlobal?: {
            acSubmissionNum?: Array<{ difficulty: string; count: number }>;
          };
        } | null;
      };
    };

    const user = json.data?.matchedUser;
    const stats = user?.submitStatsGlobal?.acSubmissionNum;
    if (!user || !stats) {
      return fallback;
    }

    const byDiff = Object.fromEntries(
      stats.map((s) => [s.difficulty, s.count])
    );

    return {
      available: true,
      username: LEETCODE_USERNAME,
      profileUrl: fallback.profileUrl,
      totalSolved: byDiff.All ?? null,
      easySolved: byDiff.Easy ?? null,
      mediumSolved: byDiff.Medium ?? null,
      hardSolved: byDiff.Hard ?? null,
      ranking: user.profile?.ranking ?? null,
    };
  } catch {
    return fallback;
  }
}
