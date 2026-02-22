import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { GitHubUser } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Building, Link as LinkIcon } from 'lucide-react';

interface UserSummaryCardProps {
  user: GitHubUser;
}

export function UserSummaryCard({ user }: UserSummaryCardProps) {
  const avatar =
    PlaceHolderImages.find((img) => img.id === 'github-avatar-1')
      ?.imageUrl || '/fallback-avatar.png';

  return (
    <Card>
      <CardHeader className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
        <Image
          src={avatar}
          alt={user.name || user.login}
          width={80}
          height={80}
          className="rounded-full border-2 border-primary"
          data-ai-hint="user avatar"
        />
        <div className="flex-1 space-y-1">
          <CardTitle className="font-headline text-3xl">{user.name}</CardTitle>
          <CardDescription className="text-xl text-muted-foreground">
            @{user.login}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p className="mb-4">{user.bio}</p>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          {user.company && (
            <div className="flex items-center gap-1">
              <Building className="h-4 w-4" />
              <span>{user.company}</span>
            </div>
          )}
          {user.location && (
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{user.location}</span>
            </div>
          )}
          {user.blog && (
            <a
              href={user.blog}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-primary"
            >
              <LinkIcon className="h-4 w-4" />
              <span>{user.blog}</span>
            </a>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
