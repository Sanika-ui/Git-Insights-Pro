import { formatDistanceToNow, subYears } from 'date-fns';
import type { GitHubUser, ContributionData, AiRelatedData, Repo } from './types';

// In a real app, this would use `fetch` and a GitHub token.
// For this example, we return mock data to avoid API rate limits and for stability.

const MOCK_USER: GitHubUser = {
  login: 'git-pro-user',
  id: 1,
  avatar_url: 'https://picsum.photos/seed/gh-avatar/400/400',
  html_url: 'https://github.com/git-pro-user',
  name: 'GitPro User',
  company: 'Insight Corp',
  blog: 'https://git-pro.dev',
  location: 'The Cloud',
  email: null,
  bio: 'A passionate developer exploring the world of code, one commit at a time. Focused on building scalable and beautiful web applications.',
  public_repos: 42,
  followers: 1234,
  following: 56,
  created_at: subYears(new Date(), 2).toISOString(),
  accountAge: formatDistanceToNow(subYears(new Date(), 2)),
  totalForks: 128,
};

function generateMockContributions() {
  const contributions = [];
  const dailyCommits = [];
  let totalContributionsLastYear = 0;
  let currentStreak = 0;
  let longestStreak = 0;
  const endDate = new Date();
  const startDate = subYears(endDate, 1);

  for (let d = startDate; d <= endDate; d.setDate(d.getDate() + 1)) {
    const contributionCount = Math.random() > 0.3 ? Math.floor(Math.random() * 15) : 0;
    const date = d.toISOString().split('T')[0];

    contributions.push({
      date,
      contributionCount,
      color: `hsl(140, ${Math.min(100, contributionCount * 15)}%, ${95 - Math.min(60, contributionCount * 8)}%)`,
    });
    
    dailyCommits.push({ date, commits: contributionCount });
    totalContributionsLastYear += contributionCount;

    if (contributionCount > 0) {
      currentStreak++;
    } else {
      longestStreak = Math.max(longestStreak, currentStreak);
      currentStreak = 0;
    }
  }
  longestStreak = Math.max(longestStreak, currentStreak);

  return { contributions, dailyCommits, totalContributionsLastYear, longestStreak };
}

const MOCK_CONTRIBUTIONS = generateMockContributions();

const MOCK_REPOS: Repo[] = [
  { name: 'react-dashboard-pro', description: 'A highly customizable and performant dashboard template built with React.', stargazers_count: 350, forks_count: 45, language: 'TypeScript', html_url: '#' },
  { name: 'fastapi-backend-kit', description: 'Boilerplate for building robust FastAPI backends.', stargazers_count: 210, forks_count: 30, language: 'Python', html_url: '#' },
  { name: 'dotfiles', description: 'My personal development environment configuration.', stargazers_count: 50, forks_count: 5, language: 'Shell', html_url: '#' },
  { name: 'ai-prompt-library', description: 'A collection of useful prompts for various LLMs.', stargazers_count: 150, forks_count: 20, language: null, html_url: '#' },
  { name: 'portfolio-v3', description: 'My personal portfolio website.', stargazers_count: 80, forks_count: 10, language: 'Astro', html_url: '#' },
];

const MOCK_AI_DATA: AiRelatedData = {
  focusRatio: {
    focusRatioScore: 78,
    repoDetails: MOCK_REPOS.slice(0, 3).map(r => ({ name: r.name, description: r.description || ''})),
    recentCommitDescriptions: [
      "feat: implement real-time chart updates",
      "fix: correct calculation error in analytics module",
      "refactor: improve database query performance",
      "docs: update API documentation for new endpoint",
      "feat(auth): add two-factor authentication"
    ],
    userActivitySummary: `Total commits: 1500, Active days: 280, Longest streak: 55 days`
  },
  productivity: {
    commitTimestamps: Array.from({ length: 500 }).map(() => {
      const date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 365));
      date.setHours(Math.floor(Math.random() * 24));
      return date.toISOString();
    }),
  }
}

export async function getUser(username: string): Promise<GitHubUser | null> {
  console.log(`Fetching mock data for user: ${username}`);
  // In a real app, you would fetch from GitHub API and handle errors
  if (username.toLowerCase() === '404') return null;
  return new Promise(resolve => setTimeout(() => resolve(MOCK_USER), 500));
}

export async function getUserContributions(username: string): Promise<ContributionData> {
  console.log(`Fetching mock contributions for user: ${username}`);
  return new Promise(resolve => setTimeout(() => resolve(MOCK_CONTRIBUTIONS), 500));
}

export async function getUserRepos(username: string): Promise<Repo[]> {
  console.log(`Fetching mock repos for user: ${username}`);
  const totalForks = MOCK_REPOS.reduce((acc, repo) => acc + repo.forks_count, 0);
  MOCK_USER.totalForks = totalForks;
  return new Promise(resolve => setTimeout(() => resolve(MOCK_REPOS), 500));
}

export async function getAiRelatedData(username: string): Promise<AiRelatedData> {
  console.log(`Fetching mock AI-related data for: ${username}`);
  return new Promise(resolve => setTimeout(() => resolve(MOCK_AI_DATA), 500));
}
