"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/idea", label: "The Idea" },
  { href: "/team", label: "Team" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="site-nav">
      {links.map((link) => {
        const active =
          pathname === link.href || pathname === `${link.href}/`;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={active ? "active" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
