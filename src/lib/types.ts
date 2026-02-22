import type { InterpretFocusRatioInput } from "@/ai/flows/interpret-focus-ratio";
import type { GenerateProductivityPatternInsightsInput } from "@/ai/flows/generate-productivity-pattern-insights";

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string | null;
  location: string | null;
  email: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  // Custom fields
  accountAge: string;
  totalForks: number;
}

export interface ContributionDay {
  date: string;
  contributionCount: number;
  color: string;
}

export interface ContributionData {
  totalContributionsLastYear: number;
  longestStreak: number;
  contributions: ContributionDay[];
  dailyCommits: { date: string; commits: number }[];
}

export interface Repo {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
}

export interface AiRelatedData {
  focusRatio: InterpretFocusRatioInput;
  productivity: GenerateProductivityPatternInsightsInput;
}
