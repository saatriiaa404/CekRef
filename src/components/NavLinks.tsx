"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", text: "cek" },
  { href: "/edukasi", text: "edukasi" },
  { href: "/tes", text: "tes" },
  { href: "/riwayat", text: "riwayat" },
];

function isCurrent(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Main menu; the current page is marked with aria-current and a mustard highlight. */
export function NavLinks({ showAdmin }: { showAdmin: boolean }) {
  const pathname = usePathname();
  const links = showAdmin ? [...LINKS, { href: "/admin", text: "admin" }] : LINKS;

  return (
    <nav aria-label="Menu utama" className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      {links.map((link) => {
        const current = isCurrent(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={current ? "page" : undefined}
            className={
              current
                ? "bg-mustard px-1.5 font-bold text-tinta"
                : "px-1.5 font-bold text-tinta underline-offset-4 hover:underline"
            }
          >
            {link.text}
          </Link>
        );
      })}
    </nav>
  );
}
