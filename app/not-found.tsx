import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="py-24">
      <h1 className="font-serif text-3xl font-medium text-ink">Page not found</h1>
      <p className="mt-3 text-muted">The link may be broken, or the page may have moved.</p>
      <p className="mt-6">
        <Link href="/" className="link">
          ← Back to the home page
        </Link>
      </p>
    </section>
  );
}
