import { type JSX } from "react";

import MainLogo from "@assets/main-logo.svg";

interface Properties {
  className?: string;
}

export function Logo({ className = "h-24 w-auto" }: Properties): JSX.Element {
  return <MainLogo className={className} />;
}
