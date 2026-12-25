"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  BookIcon,
  ChartIcon,
  GearIcon,
  HandsIcon,
  HeartIcon,
  HomeIcon,
  LearnIcon,
  TasbihIcon,
} from "./icons";

const MAIN_LINKS = [
  { href: "/", label: "Beranda", Icon: HomeIcon },
  { href: "/tasbih", label: "Tasbih", Icon: TasbihIcon },
  { href: "/dzikir", label: "Zikir", Icon: BookIcon },
  { href: "/doa", label: "Doa", Icon: HandsIcon },
  { href: "/belajar", label: "Belajar", Icon: LearnIcon },
  { href: "/statistik", label: "Statistik", Icon: ChartIcon },
  { href: "/infaq", label: "Infaq", Icon: HeartIcon },
];

// Di HP hanya muat 6 tombol, jadi Statistik pindah ke ikon di bar atas.
const BOTTOM_LINKS = MAIN_LINKS.filter((l) => l.href !== "/statistik");

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function TopBar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2" aria-label="DZIKIR, ke beranda">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full bg-primary font-arabic text-lg leading-none text-white"
          >
            ذ
          </span>
          <span className="text-lg font-semibold tracking-[0.2em] text-primary">DZIKIR</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {MAIN_LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(pathname, href) ? "page" : undefined}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                isActive(pathname, href) ? "bg-primary text-white" : "text-ink hover:bg-mint"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Link
            href="/statistik"
            aria-label="Statistik"
            aria-current={isActive(pathname, "/statistik") ? "page" : undefined}
            className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${
              isActive(pathname, "/statistik") ? "bg-mint text-primary" : "text-ink hover:bg-mint"
            }`}
          >
            <ChartIcon />
          </Link>
          <Link
            href="/pengingat"
            aria-label="Pengingat"
            aria-current={isActive(pathname, "/pengingat") ? "page" : undefined}
            className={`grid h-10 w-10 place-items-center rounded-full ${
              isActive(pathname, "/pengingat") ? "bg-mint text-primary" : "text-ink hover:bg-mint"
            }`}
          >
            <BellIcon />
          </Link>
          <Link
            href="/pengaturan"
            aria-label="Pengaturan"
            aria-current={isActive(pathname, "/pengaturan") ? "page" : undefined}
            className={`grid h-10 w-10 place-items-center rounded-full ${
              isActive(pathname, "/pengaturan") ? "bg-mint text-primary" : "text-ink hover:bg-mint"
            }`}
          >
            <GearIcon />
          </Link>
        </div>
      </div>
    </header>
  );
}

export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Navigasi bawah"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <ul className="mx-auto grid max-w-lg grid-cols-6">
        {BOTTOM_LINKS.map(({ href, label, Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-medium ${
                  active ? "text-primary" : "text-muted"
                }`}
              >
                <span
                  className={`grid h-7 w-11 place-items-center rounded-full ${active ? "bg-mint" : ""}`}
                >
                  <Icon width={22} height={22} />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
