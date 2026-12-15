import { type JSX } from "react";

import { Button } from "@repo/ui/button";

export default function Home(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background p-8">
      <h1 className="text-4xl font-bold text-foreground">Hello World</h1>
      <Button appName="docs">Click Me</Button>
    </div>
  );
}
