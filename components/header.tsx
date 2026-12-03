import { navLinks, profile } from "@/lib/data";

/** A plain text header: name on the left, section links on the right. */
export function Header() {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 border-b border-rule pt-8 pb-4 text-[0.95rem]">
      <a href="#top" className="font-serif text-lg font-medium text-ink">
        {profile.name}
      </a>
      <nav aria-label="Primary">
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="text-muted transition-colors hover:text-ink">
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resumeUrl} className="link">
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
