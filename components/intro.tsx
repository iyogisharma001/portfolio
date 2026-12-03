import Image from "next/image";
import { LocalTime, TimeAgo } from "@/components/ui/time";
import { profile } from "@/lib/data";
import type { LiveStats } from "@/lib/github";

const links = [
  { label: "Email", href: `mailto:${profile.email}` },
  { label: "GitHub", href: profile.githubUrl },
  { label: "LinkedIn", href: profile.linkedinUrl },
  { label: "LeetCode", href: profile.leetcodeUrl },
  { label: "Resume (PDF)", href: profile.resumeUrl },
];

export function Intro({ stats }: { stats: LiveStats }) {
  return (
    <section id="top" className="pt-14 sm:pt-20">
      <div className="flex items-start justify-between gap-6">
        <div>
          <h1 className="font-serif text-4xl font-medium tracking-tight text-ink sm:text-[2.75rem] sm:leading-tight">
            {profile.name}
          </h1>
          <p className="mt-1 font-serif text-xl text-muted italic">
            {profile.headline} — {profile.tagline}
          </p>
        </div>
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={profile.name}
            width={88}
            height={88}
            priority
            className="size-20 shrink-0 rounded-full object-cover sm:size-22"
          />
        ) : null}
      </div>

      <div className="mt-8 space-y-4">
        <p>{profile.intro}</p>
        <p>
          {profile.availability} The quickest way to reach me is{" "}
          <a href={`mailto:${profile.email}`} className="link">
            email
          </a>
          .
        </p>
      </div>

      <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="link"
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm leading-relaxed text-faint">
        {stats.latest ? (
          <>
            Last pushed to{" "}
            <a href={stats.latest.url} target="_blank" rel="noopener noreferrer" className="link-quiet">
              {stats.latest.name}
            </a>{" "}
            <TimeAgo iso={stats.latest.pushedAt} />.{" "}
          </>
        ) : null}
        {stats.leetcodeSolved !== null ? <>{stats.leetcodeSolved} problems solved on LeetCode. </> : null}
        It&apos;s <LocalTime timeZone={profile.timezone} label="" />
        in {profile.location}.
      </p>
    </section>
  );
}
