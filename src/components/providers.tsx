"use client";

import type { ReactNode } from "react";
import { LocaleProvider } from "@/lib/i18n";
import { PageTransition } from "@/components/page-transition";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <PageTransition>{children}</PageTransition>
    </LocaleProvider>
  );
}
