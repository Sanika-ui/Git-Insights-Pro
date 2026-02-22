import { notFound } from 'next/navigation';
import {
  Users,
  Star,
  GitFork,
  GitCommitHorizontal,
  CalendarDays,
  TrendingUp,
  Zap,
  Flame,
} from 'lucide-react';
import {
  getUser,
  getUserContributions,
  getUserRepos,
  getAiRelatedData,
} from '@/lib/data';
import { StatCard } from '@/components/dashboard/stat-card';
import { UserSummaryCard } from '@/components/dashboard/user-summary-card';
import { ContributionGraph } from '@/components/dashboard/contribution-graph';
import { CommitsChart } from '@/components/dashboard/commits-chart';
import { FocusRatioCard } from '@/components/dashboard/focus-ratio-card';
import { ProductivityPatternsCard } from '@/components/dashboard/productivity-patterns-card';
import { DciCard } from '@/components/dashboard/dci-card';
import { MomentumCard } from '@/components/dashboard/momentum-card';
import { BurnoutCard } from '@/components/dashboard/burnout-card';

export const revalidate = 3600; // Revalidate every hour

interface DashboardPageProps {
  params: {
    username: string;
  };
}

export default async function DashboardPage({ params }: DashboardPageProps) {
  const { username } = params;

  const userData = await getUser(username);
  if (!userData) {
    notFound();
  }

  const contributionsData = await getUserContributions(username);
  const repoData = await getUserRepos(username);
  const aiData = await getAiRelatedData(username);

  const totalStars = repoData.reduce(
    (acc, repo) => acc + repo.stargazers_count,
    0
  );
  const totalForks = repoData.reduce((acc, repo) => acc + repo.forks_count, 0);

  return (
    <div className="container py-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="md:col-span-2 lg:col-span-3">
          <UserSummaryCard user={userData} />
        </div>

        <StatCard title="Followers" value={userData.followers} icon={Users} />
        <StatCard title="Total Stars" value={totalStars} icon={Star} />
        <StatCard
          title="Total Forks"
          value={totalForks}
          icon={GitFork}
        />
        <StatCard
          title="Total Repos"
          value={userData.public_repos}
          icon={GitCommitHorizontal}
        />
        <StatCard
          title="Account Age"
          value={userData.accountAge}
          icon={CalendarDays}
        />
        <StatCard
          title="Longest Streak"
          value={`${contributionsData.longestStreak} days`}
          icon={TrendingUp}
        />

        <div className="md:col-span-2 lg:col-span-3">
          <ContributionGraph
            data={contributionsData.contributions}
            totalContributions={contributionsData.totalContributionsLastYear}
          />
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <CommitsChart data={contributionsData.dailyCommits} />
        </div>

        <DciCard icon={Zap} />
        <MomentumCard icon={TrendingUp} />
        <BurnoutCard icon={Flame} />

        <FocusRatioCard dataForAi={aiData.focusRatio} />

        <ProductivityPatternsCard dataForAi={aiData.productivity} />
      </div>
    </div>
  );
}
