import { Flame } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface BurnoutCardProps {
  icon: typeof Flame;
}

export function BurnoutCard({ icon: Icon }: BurnoutCardProps) {
  // Mocked data as AI is not available
  const burnoutLevel = 'Low';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg font-headline">Burnout Signal</CardTitle>
        </div>
        <CardDescription>
          Identifies patterns suggesting potential burnout.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-primary">{burnoutLevel}</div>
        <p className="text-xs text-muted-foreground">
          Activity patterns appear stable and healthy.
        </p>
      </CardContent>
    </Card>
  );
}
