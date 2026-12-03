"use client"; // Error boundaries must be Client Components

import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="py-24">
      <h1 className="font-serif text-3xl font-medium text-ink">Something went wrong</h1>
      <p className="mt-3 text-muted">This part of the page failed to load.</p>
      <p className="mt-6 flex gap-5">
        <button type="button" onClick={() => retry()} className="link">
          Try again
        </button>
        <Link href="/" className="link">
          Go to the home page
        </Link>
      </p>
    </section>
  );
}
