import Link from "next/link";
import { getAllArticles, getAllProjects } from "@/lib/content";
import { plannedArticles } from "@/content/data/planned-writing";
import { buildPageMetadata } from "@/lib/seo";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { Badge } from "@/components/ui/Badge";

export const metadata = buildPageMetadata({
  title: "Technical Writing",
  description:
    "Engineering articles and architectural notes by Sumeet Singh covering multi-tenant SaaS design, idempotency and message delivery, real-time WebRTC systems, Java, Spring Boot, and applied AI.",
  path: "/writing",
});

export default function WritingPage() {
  const articles = getAllArticles();
  const projectsBySlug = new Map(
    getAllProjects().map((p) => [p.slug, p.shortTitle])
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="border-b border-[var(--border-subtle)] pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
          Engineering Notes &amp; Deep Dives
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Technical Writing
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          Practical backend architecture essays focused on reasoning, trade-offs, failure modes,
          and concrete Java/Spring Boot patterns—kept cleanly distinct from proprietary employer
          implementations.
        </p>
      </header>

      <section className="mt-10" aria-labelledby="published-articles-heading">
        <h2
          id="published-articles-heading"
          className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Published Articles ({articles.length})
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <div key={article.slug} className="flex flex-col gap-2">
              <ArticleCard article={article} />
              {article.relatedProjects.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 px-1 text-xs text-[var(--text-muted)]">
                  <span>Related work:</span>
                  {article.relatedProjects.map((slug) => (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      {projectsBySlug.get(slug) ?? slug}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="planned-articles-heading"
        className="mt-16 border-t border-[var(--border-subtle)] pt-12"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              Editorial Roadmap
            </p>
            <h2
              id="planned-articles-heading"
              className="mt-1 text-xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Planned &amp; Draft Outlines ({plannedArticles.length})
            </h2>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Structured outlines queued for deep-dive publication rather than rushed filler posts.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {plannedArticles.map((draft) => (
            <article
              key={draft.slug}
              className="rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/70 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant="warning">{draft.status}</Badge>
                <div className="flex flex-wrap gap-1.5">
                  {draft.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      #{tag.toLowerCase().replace(/\s+/g, "-")}
                    </span>
                  ))}
                </div>
              </div>

              <h3 className="mt-3 text-base font-semibold text-[var(--text-primary)]">
                {draft.title}
              </h3>

              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {draft.summary}
              </p>

              <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-[var(--text-muted)]">
                {draft.outline.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {draft.relatedProjects.length > 0 && (
                <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-muted)]">
                  <span>Connected case studies:</span>
                  {draft.relatedProjects.map((slug) => (
                    <Link
                      key={slug}
                      href={`/work/${slug}`}
                      className="text-[var(--accent-primary)] hover:underline"
                    >
                      {projectsBySlug.get(slug) ?? slug}
                    </Link>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

