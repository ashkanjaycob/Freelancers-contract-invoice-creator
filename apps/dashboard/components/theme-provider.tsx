"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// In Next.js 16 / React 19, next-themes renders an inline script for FOUC prevention.
// Suppress the React 19 false-positive warning regarding script tags inside client components.
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("Encountered a script tag while rendering React component")
    ) {
      return;
    }
    origError.apply(console, args);
  };
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
