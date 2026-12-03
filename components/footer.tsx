import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="mt-20 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-rule py-8 text-sm text-faint">
      <p>© 2026 {profile.name}</p>
      <p>
        <a href={`${profile.githubUrl}/portfolio`} target="_blank" rel="noopener noreferrer" className="link-quiet">
          Source on GitHub
        </a>
      </p>
    </footer>
  );
}
