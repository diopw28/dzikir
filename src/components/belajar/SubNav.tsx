"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/belajar", label: "Langkah" },
  { href: "/belajar/hijaiyah", label: "Hijaiyah" },
  { href: "/belajar/ulang", label: "Ulang" },
  { href: "/belajar/lancar", label: "Lancar" },
  { href: "/belajar/metode", label: "Metode" },
];

export function SubNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Menu belajar" className="-mx-4 mb-5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      <ul className="flex gap-1 sm:gap-2">
        {LINKS.map((l) => {
          const active = pathname === l.href || (l.href === "/belajar" && pathname.startsWith("/belajar/pelajaran"));
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`block whitespace-nowrap rounded-full border px-2 py-1.5 text-[13px] font-medium sm:px-3 sm:text-sm ${
                  active ? "border-primary bg-primary text-white" : "border-line bg-white hover:bg-mint"
                }`}
              >
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
