import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zobayer Hasan — Vibe Coder",
  description: "Zobayer Hasan — Vibe Coder, Tech Enthusiast and Lifelong Learner from Bogura, Bangladesh."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}