import { Zap } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface DciCardProps {
  icon: typeof Zap;
}

export function DciCard({ icon: Icon }: DciCardProps) {
  // Mocked data as AI is not available
  const dciScore = 88;
  const consistencyLevel = 'Highly Consistent';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <CardTitle className="text-lg font-headline">
            Developer Consistency Index
          </CardTitle>
        </div>
        <CardDescription>
          Measures regularity and rhythm of contributions.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-baseline gap-2">
        <span className="text-4xl font-bold text-primary">{dciScore}</span>
        <span className="text-sm font-semibold text-muted-foreground">
          / 100
        </span>
        <span className="ml-auto text-sm font-medium">
          {consistencyLevel}
        </span>
      </CardContent>
    </Card>
  );
}
