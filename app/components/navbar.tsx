"use client";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { ThemeToggle } from "./themeToggle";

const NAV_ITEMS = [
  { href: "/", label: "About" },
  { href: "/blogs", label: "Writing" },
  { href: "/uses", label: "Stack" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname()?.replace(/\/$/, "") || "/";

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between px-4 sm:px-10">
        <Link
          href="/"
          aria-label="Jigar Suthar — home"
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-foreground font-mono text-[11px] font-bold text-background">
            JS
          </span>
          <span className="hidden text-sm sm:inline">Jigar Suthar</span>
        </Link>

        <div className="flex items-center gap-1">
          <nav aria-label="Primary" className="flex items-center">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative rounded-md px-2 py-1.5 text-[13px] transition-colors sm:px-3 ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-2 -bottom-[13px] h-px bg-primary sm:inset-x-3"
                      transition={{ type: "spring", stiffness: 500, damping: 40 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
          <span className="mx-0.5 h-4 w-px bg-border sm:mx-1.5" aria-hidden />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
