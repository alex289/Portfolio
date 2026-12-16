import { featured } from './featured';

export type Stats = {
  stars: number;
  totalCommits: number;
  totalRepos: number;
  followers: number;
  contributions: number;
  prs: number;
  issues: number;
  topLanguages: {
    name: string;
    count: number;
    color: string;
  }[];
};

export type Project = {
  name: string;
  url: string;
  homepage: string;
  description: string;
  stargazerCount: number | null;
  language: {
    name: string;
    color: string;
  };
  topics: string[];
};

type StatsResponse = {
  data: {
    user: {
      repositories: {
        totalCount: number;
        nodes: {
          stargazers: {
            totalCount: number;
          };
          primaryLanguage: {
            name: string;
            color: string;
          } | null;
        }[];
      };
      contributionsCollection: {
        totalCommitContributions: number;
        restrictedContributionsCount: number;
      };
      followers: {
        totalCount: number;
      };
      repositoriesContributedTo: {
        totalCount: number;
      };
      pullRequests: {
        totalCount: number;
      };
      openIssues: {
        totalCount: number;
      };
      closedIssues: {
        totalCount: number;
      };
    };
  };
};

type RepoNode = {
  name: string;
  url: string;
  description: string | null;
  homepageUrl: string | null;
  stargazerCount: number;
  forkCount: number;
  isArchived: boolean;
  pushedAt: string;
  licenseInfo: { key: string } | null;
  releases: { totalCount: number };
  primaryLanguage?: {
    name: string;
    color: string;
  };
  defaultBranchRef: {
    target: { history: { totalCount: number } } | null;
  } | null;
  repositoryTopics: {
    nodes: {
      topic: {
        name: string;
      };
    }[];
  };
};

type RepoResponse = {
  data: {
    user: {
      repositories: {
        nodes: RepoNode[];
      };
    };
  };
};

export const getStats = async () => {
  if (!process.env.GITHUB_TOKEN || !process.env.GITHUB_USERNAME) return null;
  const statsResponse = await fetch('https://api.github.com/graphql', {
    next: { revalidate: 3600 }, // 1 hour
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
    body: JSON.stringify({
      query: `
        query userInfo($login: String!) {
          user(login: $login) {
            name
            login
            contributionsCollection {
              totalCommitContributions
              restrictedContributionsCount
            }
            repositoriesContributedTo(contributionTypes: [COMMIT, ISSUE, PULL_REQUEST, REPOSITORY]) {
              totalCount
            }
            pullRequests {
              totalCount
            }
            openIssues: issues(states: OPEN) {
              totalCount
            }
            closedIssues: issues(states: CLOSED) {
              totalCount
            }
            followers {
              totalCount
            }
            repositories(ownerAffiliations: [COLLABORATOR, OWNER], first: 100) {
              totalCount,
              nodes {
                name
                stargazers {
                  totalCount
                }
                primaryLanguage {
                  name,
                  color
                }
              }
            }
          }
        }
        `,
      variables: {
        login: process.env.GITHUB_USERNAME,
      },
    }),
  }).catch(() => null);

  if (!statsResponse?.ok) {
    return null;
  }

  const data = (await statsResponse.json()) as StatsResponse;
  const user = data.data?.user;
  if (!user) return null;

  let count = 0;
  user.repositories.nodes.forEach(
    (repo: { stargazers: { totalCount: number } }) => {
      count += repo.stargazers.totalCount;
    },
  );

  const languageCounts: Record<string, { count: number; color: string }> = {};

  user.repositories.nodes.forEach((repo) => {
    const languageName = repo.primaryLanguage?.name;
    const languageColor = repo.primaryLanguage?.color;

    if (languageName) {
      if (!languageCounts[languageName]) {
        languageCounts[languageName] = { count: 0, color: languageColor || '' };
      }

      languageCounts[languageName].count += 1;
    }
  });

  const topLanguages = Object.entries(languageCounts)
    .map(([name, { count, color }]) => ({
      name,
      count,
      color,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return {
    stars: count,
    totalCommits:
      user.contributionsCollection.totalCommitContributions +
      user.contributionsCollection.restrictedContributionsCount,
    totalRepos: user.repositories.totalCount,
    followers: user.followers.totalCount,
    contributions: user.repositoriesContributedTo.totalCount,
    prs: user.pullRequests.totalCount,
    issues: user.openIssues.totalCount + user.closedIssues.totalCount,
    topLanguages: topLanguages,
  } as Stats;
};

const MONTH_IN_MS = 1000 * 60 * 60 * 24 * 30.44;
const FRESHNESS_HALF_LIFE_MONTHS = 18;

const logScore = (value: number, reference: number) =>
  Math.min(1, Math.log10(1 + value) / Math.log10(1 + reference));

const isShowcaseWorthy = (
  repo: Pick<RepoNode, 'isArchived' | 'description' | 'name'>,
  login: string,
) =>
  !repo.isArchived &&
  !!repo.description?.trim() &&
  repo.name.toLowerCase() !== login.toLowerCase() &&
  repo.name !== '.github';

// Ranks a repo 0-100 from signals GitHub already tracks, so the showcase stays
// curated without a hardcoded list or topics. `newestPush` keeps the freshness
// term deterministic -- reading the wall clock here would break prerendering.
const scoreRepo = (repo: RepoNode, newestPush: number) => {
  const commits = repo.defaultBranchRef?.target?.history.totalCount ?? 0;
  const monthsBehind = (newestPush - Date.parse(repo.pushedAt)) / MONTH_IN_MS;

  return (
    35 * logScore(repo.stargazerCount, 300) +
    20 * logScore(commits, 500) +
    15 * Math.pow(0.5, monthsBehind / FRESHNESS_HALF_LIFE_MONTHS) +
    10 * logScore(repo.forkCount, 40) +
    10 * logScore(repo.releases.totalCount, 30) +
    (repo.homepageUrl ? 6 : 0) +
    (repo.licenseInfo ? 4 : 0)
  );
};

type PublicRepo = {
  name: string;
  html_url: string;
  description: string | null;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  language: string | null;
  topics: string[];
};

const languageColors: Record<string, string> = {
  TypeScript: '#3178c6',
  C: '#555555',
  'C#': '#178600',
  Go: '#00add8',
  Typst: '#239dad',
  Shell: '#89b439',
  Lua: '#4255bd',
};

// The public endpoint keeps the project gallery live without a personal token.
async function getPublicProjects(login: string): Promise<Project[] | null> {
  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(login)}/repos?sort=pushed&per_page=100`,
    { next: { revalidate: 3600 } },
  ).catch(() => null);
  if (!response?.ok) return null;
  const repos: PublicRepo[] = await response.json();
  return repos
    .filter(
      (repo) =>
        !repo.fork &&
        isShowcaseWorthy({ ...repo, isArchived: repo.archived }, login),
    )
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .map((repo) => ({
      name: repo.name,
      url: repo.html_url,
      homepage: repo.homepage ?? '',
      description: repo.description ?? '',
      stargazerCount: repo.stargazers_count,
      language: {
        name: repo.language ?? '',
        color: languageColors[repo.language ?? ''] ?? '',
      },
      topics: repo.topics,
    }));
}

export async function getProjects() {
  const login = process.env.GITHUB_USERNAME || 'alex289';
  const ranked = process.env.GITHUB_TOKEN
    ? await getRankedProjects(login)
    : null;
  return (
    ranked ??
    (await getPublicProjects(login)) ??
    (login === 'alex289' ? featured : [])
  );
}

export async function getFeaturedProjects() {
  const projects = await getProjects();
  const selected = featured.flatMap(({ name }) =>
    projects.filter((repo) => repo.name === name),
  );
  return [
    ...selected,
    ...projects.filter((repo) => !selected.includes(repo)),
  ].slice(0, 3);
}

async function getRankedProjects(login: string) {
  const reposResponse = await fetch('https://api.github.com/graphql', {
    next: { revalidate: 3600 }, // 1 hour
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
    },
    body: JSON.stringify({
      query: `
        query projectsInfo($login: String!) {
          user(login: $login) {
            repositories(first: 100, orderBy: {field: PUSHED_AT, direction: DESC}, privacy: PUBLIC, isFork: false) {
              nodes {
                name
                url
                description
                homepageUrl
                stargazerCount
                forkCount
                isArchived
                pushedAt
                licenseInfo {
                  key
                }
                releases {
                  totalCount
                }
                primaryLanguage {
                  name
                  color
                }
                defaultBranchRef {
                  target {
                    ... on Commit {
                      history {
                        totalCount
                      }
                    }
                  }
                }
                repositoryTopics(first: 5) {
                  nodes {
                    topic {
                      name
                    }
                  }
                }
              }
            }
          }
        }
        `,
      variables: {
        login: login,
      },
    }),
  }).catch(() => null);

  if (!reposResponse?.ok) {
    return null;
  }

  const data = (await reposResponse.json()) as RepoResponse;

  if (!data.data?.user) return null;
  const candidates = data.data.user.repositories.nodes.filter((repo) =>
    isShowcaseWorthy(repo, login),
  );

  if (candidates.length === 0) {
    return [];
  }

  const newestPush = Math.max(
    ...candidates.map((repo) => Date.parse(repo.pushedAt)),
  );

  return candidates
    .map((repo) => ({ repo, score: scoreRepo(repo, newestPush) }))
    .sort((a, b) => b.score - a.score)
    .map(
      ({ repo }) =>
        ({
          name: repo.name,
          url: repo.url,
          homepage: repo.homepageUrl ?? '',
          description: repo.description ?? '',
          stargazerCount: repo.stargazerCount,
          language: {
            name: repo.primaryLanguage?.name || '',
            color: repo.primaryLanguage?.color || '',
          },
          topics: repo.repositoryTopics.nodes.map((node) => node.topic.name),
        }) as Project,
    );
}
