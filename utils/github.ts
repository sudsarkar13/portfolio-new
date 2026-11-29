import "server-only";

export interface GitHubStats {
  totalCommits: number;
  collaborations: number;
  joinedYear: number;
}

async function githubQuery(query: string, variables: Record<string, string>) {
  // Server-only secret. Never rename this with a NEXT_PUBLIC_ prefix:
  // that would copy the token into the browser bundle.
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("GITHUB_TOKEN is not set");

  const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    throw new Error(`GitHub API responded with ${response.status}`);
  }

  // GraphQL can return partial data next to `errors` (for example when the
  // token cannot list a repository's collaborators), so only a missing user
  // counts as a failure.
  const body = await response.json();
  if (!body.data?.user) {
    throw new Error(body.errors?.[0]?.message ?? "GitHub returned no user");
  }
  return body.data.user;
}

// Throws on failure so that callers never cache placeholder zeros.
export async function getGithubStats(username: string): Promise<GitHubStats> {
  const user = await githubQuery(
    `
      query($username: String!) {
        user(login: $username) {
          createdAt
          contributionsCollection {
            contributionYears
          }
          repositories(first: 100, privacy: PUBLIC) {
            nodes {
              collaborators {
                totalCount
              }
              isFork
            }
          }
        }
      }
    `,
    { username }
  );

  const collaborations = user.repositories.nodes.reduce(
    (
      total: number,
      repo: { isFork: boolean; collaborators?: { totalCount: number } } | null
    ) =>
      repo?.collaborators && !repo.isFork
        ? total + repo.collaborators.totalCount
        : total,
    0
  );

  const yearlyTotals: number[] = await Promise.all(
    user.contributionsCollection.contributionYears.map(async (year: number) => {
      const yearUser = await githubQuery(
        `
          query($username: String!, $from: DateTime!, $to: DateTime!) {
            user(login: $username) {
              contributionsCollection(from: $from, to: $to) {
                totalCommitContributions
                restrictedContributionsCount
              }
            }
          }
        `,
        {
          username,
          from: `${year}-01-01T00:00:00Z`,
          to: `${year}-12-31T23:59:59Z`,
        }
      );
      const { totalCommitContributions, restrictedContributionsCount } =
        yearUser.contributionsCollection;
      return totalCommitContributions + restrictedContributionsCount;
    })
  );

  return {
    totalCommits: yearlyTotals.reduce((sum, count) => sum + count, 0),
    collaborations,
    joinedYear: new Date(user.createdAt).getFullYear(),
  };
}
