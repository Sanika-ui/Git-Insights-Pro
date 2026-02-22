'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export function GithubUserSearchForm() {
  const [username, setUsername] = useState('');
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      router.push(`/${username.trim()}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center space-x-2"
    >
      <Input
        type="text"
        placeholder="Enter a GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="h-12 flex-1 text-base"
        aria-label="GitHub username"
      />
      <Button type="submit" size="lg" aria-label="Search">
        <Search className="h-5 w-5" />
        <span className="ml-2 hidden sm:inline">Analyze</span>
      </Button>
    </form>
  );
}
