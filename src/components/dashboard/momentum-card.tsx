import { TrendingUp } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface MomentumCardProps {
  icon: typeof TrendingUp;
}

export function MomentumCard({ icon: Icon }: MomentumCardProps) {
  // Mocked data as AI is not available
  const momentumTrend = 'Increasing';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg font-headline">Momentum Score</CardTitle>
        </div>
        <CardDescription>
          Detects if recent activity is trending up or down.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-primary">{momentumTrend}</div>
        <p className="text-xs text-muted-foreground">
          Activity has been picking up over the last few weeks.
        </p>
      </CardContent>
    </Card>
  );
}
