"use client";

import { type JSX, type ReactNode } from "react";

import { cn } from "./lib/utilities";

interface ButtonProperties {
  appName: string;
  children: ReactNode;
  className?: string;
}

export function Button({
  appName,
  children,
  className,
}: ButtonProperties): JSX.Element {
  return (
    <button
      className={cn(
        "rounded-lg bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        className,
      )}
      onClick={() => alert(`Hello from your ${appName} app!`)}
    >
      {children}
    </button>
  );
}
