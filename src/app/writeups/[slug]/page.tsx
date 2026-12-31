import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { blogs } from "@/data/blogs";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | Sibhi`,
    description: formatDate(post.publishedAt),
  };
}

export default async function WriteupDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogs.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col px-4 py-10">
      <div className="pb-8 flex items-center gap-4">
        <Link
          href="/writeups"
          className="text-sm text-muted-foreground transition-colors hover:text-zinc-950 dark:hover:text-zinc-50"
        >
          Back to writeups
        </Link>
      </div>

      <header className="pb-6 border-b border-border/60">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-snug">
          {post.title}
        </h1>
        <p className="pt-2 text-xs text-muted-foreground">
          {formatDate(post.publishedAt)}
        </p>
      </header>

      <article className="pt-6 text-sm sm:text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
        <Markdown
          remarkPlugins={[remarkGfm]}
          components={{
            h2: ({ children }) => (
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-foreground mt-10 mb-3">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-foreground mt-6 mb-2">
                {children}
              </h3>
            ),
            p: ({ children }) => <p className="my-4 leading-relaxed">{children}</p>,
            ul: ({ children }) => (
              <ul className="list-disc pl-6 my-4 space-y-1.5">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal pl-6 my-4 space-y-1.5">{children}</ol>
            ),
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            strong: ({ children }) => (
              <strong className="font-semibold text-foreground">{children}</strong>
            ),
            a: ({ href, children }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 text-foreground hover:opacity-80"
              >
                {children}
              </a>
            ),
            img: ({ src, alt }) => (
              <img
                src={src}
                alt={alt ?? ""}
                className="w-full rounded border border-border/60 my-6 object-cover"
              />
            ),
            pre: ({ children }) => (
              <pre className="my-5 overflow-x-auto rounded border border-border bg-zinc-50 dark:bg-zinc-900/60 p-4 text-xs sm:text-sm font-mono leading-relaxed text-foreground">
                {children}
              </pre>
            ),
            code: ({ className, children }) => {
              const isBlock = Boolean(className?.includes("language-"));
              if (isBlock) {
                return <code className={className}>{children}</code>;
              }
              return (
                <code className="rounded bg-zinc-200/70 dark:bg-zinc-800 px-1.5 py-0.5 text-[0.85em] font-mono text-foreground">
                  {children}
                </code>
              );
            },
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-border pl-4 italic my-5 text-muted-foreground">
                {children}
              </blockquote>
            ),
          }}
        >
          {post.content}
        </Markdown>
      </article>
    </main>
  );
}
