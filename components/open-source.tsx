import { Section } from "@/components/ui/section";
import { openSource } from "@/lib/data";

export function OpenSource() {
  return (
    <Section id="open-source" title="Open source">
      <p className="-mt-2 mb-8 text-muted">Pull requests merged into projects other people run.</p>
      <ul className="space-y-8">
        {openSource.map((project) => (
          <li key={project.name}>
            <h3 className="font-medium text-ink">{project.name}</h3>
            <p className="text-sm text-faint">{project.about}</p>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-faint">
              {project.merged.map((pr) => (
                <li key={pr.href}>
                  <a href={pr.href} target="_blank" rel="noopener noreferrer" className="link">
                    {pr.title}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
