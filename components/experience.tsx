import { Section } from "@/components/ui/section";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <Section id="experience" title="Work">
      <ol className="space-y-10">
        {experience.map((job) => (
          <li key={`${job.organization}-${job.title}`}>
            <article>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-medium text-ink">
                  {job.title}, {job.organization}
                </h3>
                <p className="text-sm text-faint tabular-nums">{job.period}</p>
              </div>
              <p className="text-sm text-faint">{[job.meta, job.location].filter(Boolean).join(" · ")}</p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-faint">
                {job.points.map((point) => (
                  <li key={point.slice(0, 32)}>{point}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
