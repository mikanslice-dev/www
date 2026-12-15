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
        "bg-primary text-primary-foreground hover:bg-primary/90 focus:ring-ring rounded-lg px-4 py-2 transition-colors focus:ring-2 focus:ring-offset-2 focus:outline-none",
        className,
      )}
      onClick={() => alert(`Hello from your ${appName} app!`)}
    >
      {children}
    </button>
  );
}
