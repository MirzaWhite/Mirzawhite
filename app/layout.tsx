import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RZN8 — Resonate",
  description: "A cinematic 3D storytelling landing page for RZN8 premium cricket bats.",
  openGraph: {
    title: "RZN8 — You Got This",
    description: "Premium cricket bats engineered for the moment your gear becomes your voice.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-obsidian font-sans text-porcelain antialiased">{children}</body>
    </html>
  );
}
