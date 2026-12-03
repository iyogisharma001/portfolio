"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { getEndorsements, toggleEndorsement } from "@/actions/endorsements";
import { TimeAgo } from "@/components/ui/time";
import type { Project } from "@/lib/data";
import type { RepoStats } from "@/lib/github";

/** Endorsement counts with optimistic toggling backed by a server action. */
function useEndorsements() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [endorsed, setEndorsed] = useState<Set<string>>(new Set());
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getEndorsements()
      .then((state) => {
        if (cancelled) return;
        setCounts(state.counts);
        setEndorsed(new Set(state.endorsed));
      })
      .catch(() => {
        // Counts are a nice-to-have; the list works without them.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const apply = useCallback((slug: string, count: number, isEndorsed: boolean) => {
    setCounts((previous) => ({ ...previous, [slug]: Math.max(0, count) }));
    setEndorsed((previous) => {
      const next = new Set(previous);
      if (isEndorsed) next.add(slug);
      else next.delete(slug);
      return next;
    });
  }, []);

  async function toggle(slug: string) {
    if (pending) return;
    const wasEndorsed = endorsed.has(slug);
    const before = counts[slug] ?? 0;

    setPending(slug);
    apply(slug, before + (wasEndorsed ? -1 : 1), !wasEndorsed);

    try {
      const result = await toggleEndorsement(slug);
      if (result.ok) {
        apply(slug, result.count, result.endorsed);
        if (result.endorsed) toast.success("Thanks for the endorsement!");
      } else {
        apply(slug, before, wasEndorsed);
        toast.error(result.message);
      }
    } catch {
      apply(slug, before, wasEndorsed);
      toast.error("Could not reach the server. Please try again.");
    } finally {
      setPending(null);
    }
  }

  return { counts, endorsed, pending, toggle };
}

type Endorse = { count: number; endorsed: boolean; pending: boolean; onToggle: () => void };

function EndorseLink({ count, endorsed, pending, onToggle }: Endorse) {
  return (
    <button
      type="button"
      onClick={onToggle}
      disabled={pending}
      aria-pressed={endorsed}
      className="text-faint underline decoration-rule underline-offset-[3px] transition-colors hover:text-ink disabled:opacity-60"
    >
      {endorsed ? "Endorsed" : "Endorse"}
      {count > 0 ? ` (${count})` : ""}
    </button>
  );
}

/** Links and live repository details, separated by dots. */
function MetaLine({ project, stats, endorse }: { project: Project; stats?: RepoStats; endorse: Endorse }) {
  const external = { target: "_blank", rel: "noopener noreferrer" };
  return (
    <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.95rem]">
      {project.liveUrl ? (
        <>
          <a href={project.liveUrl} className="link" {...external}>
            Live site
          </a>
          <span aria-hidden className="text-rule">·</span>
        </>
      ) : null}
      {project.githubUrl ? (
        <>
          <a href={project.githubUrl} className="link" {...external}>
            Code
          </a>
          <span aria-hidden className="text-rule">·</span>
        </>
      ) : null}
      {project.links.map((link) => (
        <span key={link.href} className="contents">
          <a href={link.href} className="link" {...external}>
            {link.label}
          </a>
          <span aria-hidden className="text-rule">·</span>
        </span>
      ))}
      {stats ? (
        <>
          <span className="text-sm text-faint">
            {stats.language ? `${stats.language}, ` : ""}updated <TimeAgo iso={stats.pushedAt} />
          </span>
          <span aria-hidden className="text-rule">·</span>
        </>
      ) : null}
      <span className="text-sm">
        <EndorseLink {...endorse} />
      </span>
    </p>
  );
}

/** "How it works" details, folded away until asked for. */
function Details({ project }: { project: Project }) {
  return (
    <details className="group mt-3">
      <summary className="cursor-pointer list-none text-[0.95rem] text-muted transition-colors select-none hover:text-ink [&::-webkit-details-marker]:hidden">
        <span className="inline-block transition-transform group-open:rotate-90">›</span> How it works
      </summary>
      <div className="mt-3 border-l-2 border-rule pl-4">
        <ul className="list-disc space-y-1.5 pl-4 text-[0.95rem] text-muted marker:text-faint">
          {project.highlights.map((highlight) => (
            <li key={highlight.slice(0, 32)}>{highlight}</li>
          ))}
        </ul>
        {project.metrics.length > 0 ? (
          <p className="mt-3 text-sm text-faint">
            {project.metrics.map((metric) => `${metric.value} ${metric.label.toLowerCase()}`).join(" · ")}
          </p>
        ) : null}
        <p className="mt-2 text-sm text-faint">Built with {project.techStack.join(", ")}.</p>
      </div>
    </details>
  );
}

type ProjectsProps = { projects: Project[]; repoStats: Record<string, RepoStats> };

export function Projects({ projects, repoStats }: ProjectsProps) {
  const { counts, endorsed, pending, toggle } = useEndorsements();
  const featured = projects.filter((project) => project.featured);
  const others = projects.filter((project) => !project.featured);

  const endorseFor = (slug: string): Endorse => ({
    count: counts[slug] ?? 0,
    endorsed: endorsed.has(slug),
    pending: pending === slug,
    onToggle: () => toggle(slug),
  });
  const statsFor = (project: Project) => (project.repo ? repoStats[project.repo] : undefined);

  return (
    <>
      <ol className="space-y-14">
        {featured.map((project, i) => (
          <li key={project.slug}>
            <article>
              <h3 className="font-serif text-xl font-medium text-ink">
                {project.title}{" "}
                <span className="font-sans text-sm font-normal text-faint">{project.category}</span>
              </h3>
              <p className="mt-1 text-muted">{project.tagline}</p>

              {project.image ? (
                <figure className="mt-5">
                  <a
                    href={project.liveUrl ?? project.githubUrl ?? undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block overflow-hidden rounded-md border border-rule bg-card shadow-sm transition-shadow hover:shadow-md"
                  >
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 640px, 100vw"
                      priority={i === 0}
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </a>
                </figure>
              ) : null}

              <p className="mt-5">{project.description}</p>
              <Details project={project} />
              <MetaLine project={project} stats={statsFor(project)} endorse={endorseFor(project.slug)} />
            </article>
          </li>
        ))}
      </ol>

      {others.length > 0 ? (
        <div className="mt-16">
          <h3 className="mb-4 font-serif text-xl font-medium text-ink">Smaller things</h3>
          <ul className="divide-y divide-rule border-y border-rule">
            {others.map((project) => (
              <li key={project.slug} className="py-5">
                <h4 className="font-medium text-ink">{project.title}</h4>
                <p className="mt-0.5 text-muted">{project.tagline}</p>
                <Details project={project} />
                <MetaLine project={project} stats={statsFor(project)} endorse={endorseFor(project.slug)} />
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  );
}
