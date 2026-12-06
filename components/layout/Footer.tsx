import Link from "next/link";
import { audiences } from "@/content/audiences";
import { photoCredits } from "@/content/photos";
import { reviewTypes } from "@/content/reviewTypes";
import { Wordmark } from "../brand/Wordmark";

const groups = [
  {
    title: "Product",
    links: [
      ...reviewTypes.map((t) => ({ href: `/reviews/${t.slug}`, label: t.title })),
      { href: "/chrome-extension", label: "Chrome extension" },
    ],
  },
  {
    title: "Use cases",
    links: audiences.map((a) => ({ href: `/for/${a.slug}`, label: a.name })),
  },
  {
    title: "Margin",
    links: [
      { href: "/waitlist", label: "The Founding 100" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="px-4 pb-6 pt-8 sm:px-8 lg:px-12">
      <div className="grid gap-10 rounded-3xl bg-card p-8 sm:p-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Wordmark />
          <p className="mt-4 max-w-[24ch] text-base text-ink-soft">Feedback that stays with the work.</p>
        </div>
        {groups.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <h2 className="text-sm text-ink-faint">{g.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-[0.9375rem] text-ink hover:text-pin">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="flex flex-col gap-2 px-2 pt-6 text-sm text-ink-faint sm:flex-row sm:justify-between">
        <span>© 2026 Margin</span>
        <span>Photos from Unsplash by {photoCredits.join(", ")}.</span>
      </div>
    </footer>
  );
}
