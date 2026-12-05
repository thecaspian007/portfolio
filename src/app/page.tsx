import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Terminal,
} from "lucide-react";
import {
  professionalSnapshot,
  siteConfig,
} from "@/content/data/profile";
import { skillDomains } from "@/content/data/skills";
import { experiences } from "@/content/data/experience";
import { getAllArticles, getAllProjects } from "@/lib/content";
import { isResumePdfAvailable } from "@/lib/resume";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ArticleCard } from "@/components/articles/ArticleCard";

export const metadata = buildPageMetadata({
  title: siteConfig.seoTitle,
  description: siteConfig.seoDescription,
  path: "/",
});

export default function HomePage() {
  const projects = getAllProjects().filter((p) => p.featured);
  const articles = getAllArticles().slice(0, 4);
  const resumeExists = isResumePdfAvailable();

  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.seoDescription,
    url: siteConfig.siteUrl,
    email: `mailto:${siteConfig.email}`,
    sameAs: [siteConfig.github, siteConfig.linkedin],
    worksFor: {
      "@type": "Organization",
      name: "SiftHub",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "BITS Pilani, Pilani Campus",
    },
    knowsAbout: [
      "Backend Engineering",
      "Java",
      "Spring Boot",
      "Distributed Systems",
      "Microservices",
      "AWS",
      "Kubernetes",
      "WebRTC",
      "Applied AI",
      "RAG",
    ],
  };

  return (
    <>
      <JsonLd data={personSchema} />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Section 2: Hero */}
        <section className="border-b border-[var(--border-subtle)] py-14 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs text-[var(--text-secondary)]">
            <Terminal className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
            <span>{siteConfig.role} · SiftHub</span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {siteConfig.name}
          </h1>

          <p className="font-serif-editorial mt-3 max-w-3xl text-xl leading-snug text-[var(--text-primary)] sm:text-2xl">
            {siteConfig.headline}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            {siteConfig.supportingDescription}
          </p>

          <div
            aria-label="Core technologies"
            className="mt-6 flex flex-wrap gap-2"
          >
            {siteConfig.highlightTechnologies.map((tech) => (
              <Badge key={tech} variant="accent">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              View Selected Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            {resumeExists ? (
              <a
                href={siteConfig.resumePath}
                download="Sumeet_Singh_CV.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </a>
            ) : (
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Resume / CV
              </Link>
            )}

            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* Section 3: Professional Snapshot */}
        <section
          aria-labelledby="snapshot-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-14"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                01 · Production Impact &amp; Scale
              </p>
              <h2
                id="snapshot-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Professional Snapshot
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Distinguishing platform scale, team/operational outcomes, and enterprise reach.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {professionalSnapshot.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    {item.scope}
                  </span>
                  <p className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {item.label}
                  </p>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Selected Engineering Work */}
        <section
          aria-labelledby="selected-work-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                02 · Systems &amp; Case Studies
              </p>
              <h2
                id="selected-work-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Selected Engineering Work
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              All projects &amp; repositories
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </section>

        {/* Section 5: Technical Expertise */}
        <section
          aria-labelledby="expertise-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-16"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                03 · Engineering Domains
              </p>
              <h2
                id="expertise-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Technical Expertise
              </h2>
            </div>
            <p className="text-xs text-[var(--text-muted)]">
              Highlighted badges reflect primary daily production stack; subtle badges reflect working/applied experience.
            </p>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {skillDomains.map((group) => (
              <div
                key={group.domain}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {group.domain}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {group.description}
                </p>
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.primary.map((skill) => (
                    <Badge key={skill} variant="accent">
                      {skill}
                    </Badge>
                  ))}
                  {group.working.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Technical Writing Preview */}
        <section
          aria-labelledby="writing-heading"
          className="border-b border-[var(--border-subtle)] py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                04 · Engineering Notes
              </p>
              <h2
                id="writing-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Technical Writing
              </h2>
            </div>
            <Link
              href="/writing"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              View writing index &amp; outlines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>

        {/* Section 7: Professional Experience Preview */}
        <section
          aria-labelledby="experience-heading"
          className="py-12 sm:py-16"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                05 · Career Timeline
              </p>
              <h2
                id="experience-heading"
                className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Professional Experience
              </h2>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] hover:underline"
            >
              Full background &amp; philosophy
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 space-y-4">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      {exp.role} · {exp.organization}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {exp.summary}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exp.focusAreas.map((area) => (
                    <Badge key={area} variant="subtle">
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

