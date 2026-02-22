'use client';
import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { getProductivityPatternsInsight } from '@/lib/actions';
import type { GenerateProductivityPatternInsightsInput, GenerateProductivityPatternInsightsOutput } from '@/ai/flows/generate-productivity-pattern-insights';
import { AiCardWrapper } from './ai-card-wrapper';

interface ProductivityPatternsCardProps {
  icon: typeof Clock;
  dataForAi: GenerateProductivityPatternInsightsInput;
}

export function ProductivityPatternsCard({
  icon,
  dataForAi,
}: ProductivityPatternsCardProps) {
  const [insight, setInsight] =
    useState<GenerateProductivityPatternInsightsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInsight() {
      try {
        setIsLoading(true);
        setError(null);
        const result = await getProductivityPatternsInsight(dataForAi);
        setInsight(result);
      } catch (error) {
        console.error('Failed to get productivity patterns insight', error);
        setError('Could not generate insight. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchInsight();
  }, [dataForAi]);

  return (
    <AiCardWrapper
      title="Productivity Patterns"
      description="Identifies your most productive days and times based on commit history."
      icon={icon}
      isLoading={isLoading}
    >
      {error && <p className="text-sm text-destructive">{error}</p>}
      {insight && (
        <div className="space-y-2 text-sm">
          <p className="text-muted-foreground">{insight.overallInsight}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2">
            <div>
              <p className="text-xs font-semibold">MOST ACTIVE DAY</p>
              <p className="font-bold text-primary">
                {insight.mostActiveDayOfWeek}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold">PEAK HOURS</p>
              <p className="font-bold text-primary">
                {insight.mostActiveHourRange}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold">WORK BIAS</p>
              <p className="font-bold text-primary">
                {insight.weekendVsWeekdayBias}
              </p>
            </div>
          </div>
        </div>
      )}
    </AiCardWrapper>
  );
}
