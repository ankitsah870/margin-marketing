"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { audiences } from "@/content/audiences";
import { reviewTypes } from "@/content/reviewTypes";
import { Wordmark } from "../brand/Wordmark";
import { ArrowUpRightIcon, ChevronDownIcon, CloseIcon, MenuIcon } from "../icons";

type MenuKey = "product" | "use-cases";

const menus: Record<MenuKey, { label: string; items: { href: string; label: string; hint: string }[] }> = {
  product: {
    label: "Product",
    items: reviewTypes.map((t) => ({ href: `/reviews/${t.slug}`, label: t.title, hint: t.lede.split(".")[0] + "." })),
  },
  "use-cases": {
    label: "Use cases",
    items: audiences.map((a) => ({ href: `/for/${a.slug}`, label: a.name, hint: a.summary })),
  },
};

const menuKeys = Object.keys(menus) as MenuKey[];

export function Nav() {
  const [open, setOpen] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    }
    function onClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const linkClass = (active: boolean) =>
    `flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9375rem] transition-colors ${
      active ? "bg-card text-ink" : "text-ink-soft hover:text-ink"
    }`;

  return (
    <header
      ref={navRef}
      className="relative z-50 rounded-t-[28px] bg-surface sm:rounded-t-[36px]"
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>
      <div className="flex h-[4.5rem] items-center justify-between gap-4 px-4 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Margin home" className="rounded-md">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {menuKeys.map((key) => (
              <li key={key} className="relative">
                <button
                  type="button"
                  aria-expanded={open === key}
                  aria-controls={`menu-${key}`}
                  onClick={() => setOpen(open === key ? null : key)}
                  className={`${linkClass(open === key || pathname.startsWith(key === "product" ? "/reviews" : "/for"))} cursor-pointer`}
                >
                  {menus[key].label}
                  <ChevronDownIcon size={14} className={`transition-transform ${open === key ? "rotate-180" : ""}`} />
                </button>
                {open === key && (
                  <div
                    id={`menu-${key}`}
                    className="absolute left-1/2 top-full mt-3 w-[22rem] -translate-x-1/2 rounded-3xl bg-surface p-2 shadow-[0_24px_60px_-20px_rgba(21,22,26,0.3)] ring-1 ring-line"
                  >
                    <ul>
                      {menus[key].items.map((item) => (
                        <li key={item.href}>
                          <Link href={item.href} className="block rounded-2xl px-4 py-3 hover:bg-card">
                            <span className="block text-[0.9375rem] font-medium text-ink">{item.label}</span>
                            <span className="mt-0.5 block text-sm text-ink-faint">{item.hint}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
            <li>
              <Link href="/chrome-extension" className={linkClass(pathname === "/chrome-extension")}>
                Chrome extension
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/waitlist"
            className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[0.9375rem] font-medium text-white hover:bg-black sm:inline-flex"
          >
            Get early access
            <ArrowUpRightIcon size={14} />
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full bg-card text-ink md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="px-4 pb-6 md:hidden">
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl bg-card p-5">
            {menuKeys.map((key) => (
              <div key={key} className="mb-5">
                <p className="mb-1 text-sm text-ink-faint">{menus[key].label}</p>
                <ul>
                  {menus[key].items.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="block py-2 text-lg font-medium text-ink">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link href="/chrome-extension" className="block py-2 text-lg font-medium text-ink">
              Chrome extension
            </Link>
            <Link
              href="/waitlist"
              className="mt-5 block rounded-full bg-ink px-4 py-3.5 text-center text-base font-medium text-white"
            >
              Get early access
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
