import { type JSX } from "react";

import { type Metadata } from "next";
import { BIZ_UDGothic, Inconsolata } from "next/font/google";

import "./styles.css";

const inconsolata = Inconsolata({
  subsets: ["latin"],
  variable: "--font-inconsolata",
});

const bizUDGothic = BIZ_UDGothic({
  subsets: ["latin"],
  variable: "--font-biz-udgothic",
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  description: "Under construction",
  title: "MikanSlice",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): JSX.Element {
  return (
    <html
      className={`${inconsolata.variable} ${bizUDGothic.variable}`}
      lang="ja"
    >
      <body className="font-mono">{children}</body>
    </html>
  );
}
