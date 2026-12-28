import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Smart Rehab | Graduation Project",
  description:
    "A camera-based home rehabilitation app that counts reps, corrects form while the patient moves, and turns every session into a progress report.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            Smart Rehab
          </Link>
          <nav className="site-nav">
            <Link href="/">Home</Link>
            <Link href="/idea">The Idea</Link>
            <Link href="/team">Team</Link>
          </nav>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          <p>Graduation Project 1 — Faculty of Computers and Information</p>
        </footer>
      </body>
    </html>
  );
}
