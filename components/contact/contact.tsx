import { ContactForm } from "@/components/contact/contact-form";
import { Section } from "@/components/ui/section";
import { profile } from "@/lib/data";

export function Contact() {
  return (
    <Section id="contact" title="Get in touch">
      <p className="text-muted">
        If you&apos;re hiring, or just want to talk about something here, email me at{" "}
        <a href={`mailto:${profile.email}`} className="link">
          {profile.email}
        </a>{" "}
        or use the form below. I usually reply within a day or two.
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
    </Section>
  );
}
