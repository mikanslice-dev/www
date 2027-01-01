import { type JSX } from "react";

import { Footer } from "@/components/footer";
import { Logo } from "@/components/logo";

export default function Home(): JSX.Element {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <main className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
        <Logo className="h-24 w-auto" />
        <p className="text-lg font-medium tracking-widest text-gray-500">
          Under Construction...
        </p>
      </main>
      <Footer />
    </div>
  );
}
