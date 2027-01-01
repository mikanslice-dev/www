import { type JSX } from "react";

export function Footer(): JSX.Element {
  const year = new Date().getFullYear();

  return (
    <footer className="py-6 text-center text-sm text-gray-500">
      <p>&copy; {year} Mikan. Licensed under MIT.</p>
    </footer>
  );
}
