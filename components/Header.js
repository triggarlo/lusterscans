"use client";

import Link from "next/link";
import { Search, Moon, Sun, User } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { usePathname } from "next/navigation";

export default function Header() {
  const { dark, toggle } = useTheme();
  const pathname = usePathname();

  const nav = [
    ["Browse", "/browse"],
    ["Library", "/library"],
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-950/90 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-0 font-serif text-lg tracking-tight">
          <span className="text-neutral-400 dark:text-neutral-500">LUSTER</span>
          <span className="text-neutral-900 dark:text-white font-bold">SCANS</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          {nav.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className={
                pathname === href
                  ? "text-neutral-900 dark:text-white font-medium"
                  : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800 dark:hover:text-neutral-200"
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Search size={17} className="text-neutral-500 dark:text-neutral-400" />
          <button onClick={toggle} aria-label="Toggle theme">
            {dark ? <Sun size={17} className="text-neutral-400" /> : <Moon size={17} className="text-neutral-500" />}
          </button>
          <button className="flex items-center gap-1 text-sm text-neutral-500 dark:text-neutral-400">
            <User size={17} /> <span className="hidden sm:inline">Sign In</span>
          </button>
        </div>
      </div>
    </header>
  );
}
