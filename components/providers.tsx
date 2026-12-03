"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";

/** Client-side providers: toast notifications for the contact form and endorsements. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Toaster position="bottom-center" theme="system" closeButton />
    </>
  );
}
