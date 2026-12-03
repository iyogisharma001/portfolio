import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** A page section with a plain serif heading. */
export function Section({ id, title, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={cn("mt-16 sm:mt-20", className)}>
      <h2 id={`${id}-heading`} className="mb-6 font-serif text-2xl font-medium tracking-tight text-ink">
        {title}
      </h2>
      {children}
    </section>
  );
}
