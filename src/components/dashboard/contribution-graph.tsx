'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import type { ContributionDay } from '@/lib/types';
import { format } from 'date-fns';

interface ContributionGraphProps {
  data: ContributionDay[];
  totalContributions: number;
}

const WEEK_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function ContributionGraph({
  data,
  totalContributions,
}: ContributionGraphProps) {
  // We need to add empty days to the start to align the first day with the correct day of the week
  const firstDay = data.length > 0 ? new Date(data[0].date).getUTCDay() : 0;
  const emptyDays = Array.from({ length: firstDay }, (_, i) => (
    <div key={`empty-${i}`} className="h-3 w-3 rounded-sm" />
  ));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Contribution Activity</CardTitle>
        <CardDescription>
          {totalContributions.toLocaleString()} contributions in the last year
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex gap-2">
            <div className="flex flex-col gap-[9px] text-xs text-muted-foreground">
              <div className="h-3 w-4" />
              <div className="h-3">Mon</div>
              <div className="h-3 w-4" />
              <div className="h-3">Wed</div>
              <div className="h-3 w-4" />
              <div className="h-3">Fri</div>
              <div className="h-3 w-4" />
            </div>
            <div className="grid grid-flow-col grid-rows-7 gap-1 overflow-x-auto pb-2">
              {emptyDays}
              {data.map((day) => (
                <Tooltip key={day.date} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <div
                      className="h-3 w-3 cursor-pointer rounded-sm"
                      style={{
                        backgroundColor:
                          day.contributionCount > 0
                            ? 'var(--color-primary)'
                            : 'hsl(var(--muted))',
                        opacity:
                          day.contributionCount > 0
                            ? Math.max(
                                0.2,
                                Math.min(1, day.contributionCount / 10)
                              )
                            : 1,
                      }}
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-sm">
                      {day.contributionCount} contributions on{' '}
                      {format(new Date(day.date), 'PPP')}
                    </p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
