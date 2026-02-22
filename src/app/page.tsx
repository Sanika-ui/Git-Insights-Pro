import { GithubUserSearchForm } from '@/components/github-user-search-form';

export default function Home() {
  return (
    <div className="container relative">
      <section className="mx-auto flex max-w-[980px] flex-col items-center gap-2 py-8 md:py-12 md:pb-8 lg:py-24 lg:pb-20">
        <h1 className="text-center text-3xl font-headline font-bold leading-tight tracking-tighter md:text-6xl lg:leading-[1.1]">
          Unlock Developer Productivity Insights
        </h1>
        <p className="max-w-[750px] text-center text-lg text-muted-foreground sm:text-xl">
          An advanced GitHub analytics platform that goes beyond commit counts
          to generate behavioral productivity insights.
        </p>
        <div className="mt-8 flex w-full max-w-sm items-center space-x-2">
          <GithubUserSearchForm />
        </div>
      </section>
    </div>
  );
}
