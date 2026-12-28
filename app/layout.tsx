import type { Metadata } from "next";
import Link from "next/link";
import Nav from "./nav";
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
          <div className="site-header-inner">
            <Link href="/" className="brand">
              <span className="brand-mark" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 13h4l2-6 4 12 2-6h4"
                    stroke="#ffffff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="brand-name">Smart Rehab</span>
            </Link>

            <Nav />
          </div>
        </header>

        <main className="site-main">{children}</main>

        <footer className="site-footer">
          <p>Graduation Project 1 — Faculty of Computers and Information</p>
        </footer>
      </body>
    </html>
  );
}
