import { Background } from "@/components/background";
import { Contact } from "@/components/contact/contact";
import { Experience } from "@/components/experience";
import { Intro } from "@/components/intro";
import { OpenSource } from "@/components/open-source";
import { ProjectsSection } from "@/components/projects/projects-section";
import { profile, siteUrl } from "@/lib/data";
import { getLiveStats } from "@/lib/github";
import { getProjects, getSkills } from "@/lib/queries";

/** schema.org Person markup so search engines can build a rich result. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  jobTitle: profile.headline,
  address: { "@type": "PostalAddress", addressLocality: "Ranchi", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Birla Institute of Technology, Mesra" },
  sameAs: [profile.githubUrl, profile.linkedinUrl, profile.leetcodeUrl],
};

/** Escape "<" so the JSON can't close the script tag early. */
const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

export default async function HomePage() {
  const [projects, skills, stats] = await Promise.all([getProjects(), getSkills(), getLiveStats()]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml }} />
      <Intro stats={stats} />
      <ProjectsSection projects={projects} repoStats={stats.repos} />
      <OpenSource />
      <Experience />
      <Background skills={skills} />
      <Contact />
    </>
  );
}
