import Link from "next/link";
import { ArrowRight, ArrowUpRight, Award, Github, GraduationCap, Linkedin } from "lucide-react";
import {
  educationInfo,
  engineeringPhilosophy,
  siteConfig,
} from "@/content/data/profile";
import { achievements, experiences } from "@/content/data/experience";
import { buildPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/Badge";
import { JsonLd } from "@/components/ui/JsonLd";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Background, career journey at SiftHub and IDfy, BITS Pilani dual-degree education, achievements, and engineering philosophy of Senior Software Engineer Sumeet Singh.",
  path: "/about",
});

export default function AboutPage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    url: `${siteConfig.siteUrl}/about`,
    sameAs: [siteConfig.github, siteConfig.linkedin],
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: educationInfo.institution,
    },
  };

  return (
    <>
      <JsonLd data={personSchema} />

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        {/* Professional Introduction */}
        <header className="border-b border-[var(--border-subtle)] pb-10">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            Background &amp; Engineering Philosophy
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            About {siteConfig.name}
          </h1>

          <div className="mt-5 max-w-3xl space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
            <p>
              I am a Senior Software Engineer with 5+ years of experience designing and building
              scalable backend systems, distributed architectures, cloud-native applications, and
              AI-powered enterprise platforms.
            </p>
            <p>
              My engineering experience spans enterprise SaaS, real-time communication systems,
              event-driven architectures, microservices, and production infrastructure.
            </p>
            <p>
              I enjoy solving complex backend problems, making thoughtful architecture decisions,
              improving system reliability, and building software that delivers measurable
              business impact.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm font-medium text-[var(--accent-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              View Resume
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Career Journey Timeline */}
        <section
          aria-labelledby="career-heading"
          className="border-b border-[var(--border-subtle)] py-12"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            01 · Experience
          </p>
          <h2
            id="career-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Career Journey
          </h2>

          <ol className="relative mt-8 space-y-8 border-l border-[var(--border-strong)] pl-6">
            {experiences.map((exp) => (
              <li key={exp.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)]"
                />
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                        {exp.organization}
                      </h3>
                      <p className="text-sm font-medium text-[var(--accent-primary)]">
                        {exp.role}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {exp.summary}
                  </p>

                  <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-[var(--text-secondary)]">
                    {exp.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {exp.focusAreas.map((area) => (
                      <Badge key={area} variant="subtle">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Education */}
        <section
          aria-labelledby="education-heading"
          className="border-b border-[var(--border-subtle)] py-12"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            02 · Academic Background
          </p>
          <h2
            id="education-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Education
          </h2>

          <div className="mt-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-3">
                <GraduationCap
                  className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    {educationInfo.institution}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[var(--text-secondary)]">
                    {educationInfo.program}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {educationInfo.duration}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {educationInfo.degrees.map((degree) => (
                <Badge key={degree} variant="accent">
                  {degree}
                </Badge>
              ))}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {educationInfo.notes}
            </p>
          </div>
        </section>

        {/* Achievements */}
        <section
          aria-labelledby="achievements-heading"
          className="border-b border-[var(--border-subtle)] py-12"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            03 · Recognition &amp; Learning
          </p>
          <h2
            id="achievements-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Achievements &amp; Training
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {achievements.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {item.context}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>

                {(item.url || item.needsConfirmation) && (
                  <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent-primary)] hover:underline"
                      >
                        View repository
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        Additional certificate/project details noted in CONTENT_REVIEW.md
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Engineering Philosophy */}
        <section aria-labelledby="philosophy-heading" className="pt-12">
          <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
            04 · How I Build Systems
          </p>
          <h2
            id="philosophy-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Engineering Philosophy
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {engineeringPhilosophy.map((principle) => (
              <div
                key={principle.title}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

