'use client';
import { useState, useEffect } from 'react';
import { BrainCircuit } from 'lucide-react';
import { getFocusRatioInsight } from '@/lib/actions';
import type { InterpretFocusRatioInput, InterpretFocusRatioOutput } from '@/ai/flows/interpret-focus-ratio';
import { Badge } from '@/components/ui/badge';
import { AiCardWrapper } from './ai-card-wrapper';

interface FocusRatioCardProps {
  icon: typeof BrainCircuit;
  dataForAi: InterpretFocusRatioInput;
}

export function FocusRatioCard({ icon, dataForAi }: FocusRatioCardProps) {
  const [insight, setInsight] = useState<InterpretFocusRatioOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchInsight() {
      try {
        setIsLoading(true);
        setError(null);
        const result = await getFocusRatioInsight(dataForAi);
        setInsight(result);
      } catch (error) {
        console.error('Failed to get focus ratio insight', error);
        setError('Could not generate insight. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    }
    fetchInsight();
  }, [dataForAi]);

  const concentrationBadgeVariant = (type?: string) => {
    switch (type) {
      case 'highly_concentrated':
        return 'default';
      case 'moderately_concentrated':
        return 'secondary';
      case 'scattered':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  return (
    <AiCardWrapper
      title="Focus Ratio"
      description="Analyzes if work is concentrated or scattered across repositories."
      icon={icon}
      isLoading={isLoading}
    >
      {error && <p className="text-sm text-destructive">{error}</p>}
      {insight && (
        <div className="space-y-4 text-sm">
          <Badge variant={concentrationBadgeVariant(insight.concentrationType)}>
            {insight.concentrationType.replace('_', ' ')}
          </Badge>
          <p className="text-muted-foreground">{insight.interpretation}</p>
          <div>
            <h4 className="font-semibold">Potential Reasons:</h4>
            <ul className="mt-1 list-disc list-inside space-y-1 text-muted-foreground">
              {insight.potentialReasons.map((reason, i) => (
                <li key={i}>{reason}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </AiCardWrapper>
  );
}
