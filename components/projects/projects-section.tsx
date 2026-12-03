import { Projects } from "@/components/projects/projects";
import { Section } from "@/components/ui/section";
import { profile, type Project } from "@/lib/data";
import type { RepoStats } from "@/lib/github";

type Props = { projects: Project[]; repoStats: Record<string, RepoStats> };

export function ProjectsSection({ projects, repoStats }: Props) {
  return (
    <Section id="work" title="Things I've built">
      <p className="-mt-2 mb-10 text-muted">
        All of these have public code on{" "}
        <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="link">
          GitHub
        </a>
        , with READMEs that explain the design and what doesn&apos;t work yet.
      </p>
      <Projects projects={projects} repoStats={repoStats} />
    </Section>
  );
}
