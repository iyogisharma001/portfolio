import type { ReactNode } from "react";
import { Section } from "@/components/ui/section";
import { achievements, athletics, education, profile, skillCategories, type Skill } from "@/lib/data";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-10 first:mt-0">
      <h3 className="mb-3 font-serif text-lg font-medium text-ink">{title}</h3>
      {children}
    </div>
  );
}

export function Background({ skills }: { skills: Skill[] }) {
  return (
    <Section id="background" title="Background">
      <div className="space-y-4 text-muted">
        {profile.bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-10">
        <Block title="Education">
          <ul className="space-y-2">
            {education.map((entry) => (
              <li key={entry.organization} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span>
                  <span className="text-ink">{entry.organization}</span>
                  <span className="text-muted">
                    {" "}
                    — {entry.title}
                    {entry.meta ? `, ${entry.meta}` : ""}
                  </span>
                </span>
                <span className="text-sm text-faint tabular-nums">{entry.period}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Awards">
          <ul className="list-disc space-y-1.5 pl-5 text-muted marker:text-faint">
            {achievements.map((item) => (
              <li key={item.title}>
                {item.href ? (
                  <a href={item.href} target="_blank" rel="noopener noreferrer" className="link">
                    {item.title}
                  </a>
                ) : (
                  <span className="text-ink">{item.title}</span>
                )}
                {" — "}
                {item.detail}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Away from the keyboard">
          <p className="text-muted">
            I compete in athletics and strength sports:{" "}
            {athletics.map((item, i) => (
              <span key={item.title}>
                <span className="text-ink">{item.title.replace(" — ", " in ")}</span> ({item.detail})
                {i < athletics.length - 2 ? ", " : i === athletics.length - 2 ? " and " : "."}
              </span>
            ))}{" "}
            Training for a 400m and grinding DSA problems turn out to need the same habit: show up every day and
            measure honestly.
          </p>
        </Block>

        <Block title="Tools I use">
          <dl className="space-y-1.5">
            {skillCategories.map((category) => {
              const items = skills.filter((skill) => skill.category === category);
              if (items.length === 0) return null;
              return (
                <div key={category} className="sm:flex sm:gap-3">
                  <dt className="shrink-0 text-faint sm:w-44">{category}</dt>
                  <dd className="text-muted">{items.map((skill) => skill.name).join(", ")}</dd>
                </div>
              );
            })}
          </dl>
        </Block>
      </div>
    </Section>
  );
}
