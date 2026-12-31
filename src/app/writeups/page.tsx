import Link from "next/link";
import { blogs } from "@/data/blogs";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });

export default function WriteupsPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-4 py-10">
      <div className="pb-8">
        <Link
          href="/"
          className="text-sm text-muted-foreground transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
        >
          Back
        </Link>
      </div>

      <div className="pb-8">
        <h1 className="text-2xl font-bold tracking-tight">Writeups</h1>
        <p className="pt-2 text-sm text-muted-foreground">
          Technical things I have written
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {blogs.map((item) => (
          <Link
            key={item.slug}
            href={item.url}
            className="group flex items-start justify-between rounded px-1.5 py-1.5 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/40"
          >
            <div className="min-w-0">
              <span className="block text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-zinc-50">
                {item.title}
              </span>
              <span className="block pt-0.5 text-xs text-zinc-400 dark:text-zinc-500">
                {formatDate(item.publishedAt)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
