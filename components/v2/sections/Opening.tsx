import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRightIcon, BoardIcon, CheckIcon, ChromeIcon, LockIcon, ReplyIcon } from "../../icons";
import { PinMark } from "../../pins/Pin";
import { ScrubText } from "../../ScrubText";
import { ActionLink, maskWords } from "../../ui";
import { Abstract, Band, Display, Label, SecondaryLink, art, type } from "../kit";

/** Floating UI used in demos: white, thin ring, soft shadow. */
export const tile = "rounded-xl bg-white shadow-[0_10px_30px_-14px_rgba(17,17,17,0.3)] ring-1 ring-black/5";

/* ---------- 02 Hero ---------- */

/** The signature moment: Margin's dashed outline marks "exactly" and a pin lands on it. */
function HeroTitle() {
  const [before, next] = maskWords("Feedback,", 0);
  const [after] = maskWords("where it belongs.", next + 1);
  return (
    <h1
      id="hero-title"
      className="hero-words font-display text-[clamp(3.25rem,1.4rem+6.2vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-white"
    >
      {before}{" "}
      <span className="relative inline-block">
        <span className="word">
          <span className="italic" style={{ "--i": next } as CSSProperties}>
            exactly
          </span>
        </span>
        <span
          aria-hidden
          className="absolute -inset-x-[0.08em] inset-y-[0.04em] animate-note-in rounded-[0.18em] border-2 border-dashed border-white/80 [animation-delay:1000ms]"
        />
        {/* Blank pin: the heading's text stays exactly "Feedback, exactly where it belongs." */}
        <span
          aria-hidden
          className="absolute -right-[0.3em] -top-[0.12em] size-[0.32em] animate-pin-drop rounded-[50%_50%_50%_0] bg-electric shadow-[0_6px_16px_-4px_rgba(0,0,0,0.4)] ring-2 ring-white [animation-delay:1250ms]"
        />
      </span>{" "}
      {after}
    </h1>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="mx-auto max-w-[90rem] px-3 sm:px-5">
      {/* Navy underneath, so the hero still reads if the artwork fails to load. */}
      <div className="relative flex min-h-[max(34rem,calc(100svh-6.5rem))] flex-col justify-between overflow-hidden rounded-[28px] bg-navy p-6 sm:p-10 lg:p-14">
        <Image src={art.ribbons.src} alt="" fill priority sizes="100vw" className="hero-settle object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,13,53,0.5),rgba(8,13,53,0.05)_30%,rgba(8,13,53,0.15)_55%,rgba(8,13,53,0.8))]" />

        <div className="relative flex items-start justify-between gap-6">
          <p className="hero-rise text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white/85">
            Visual feedback for digital work
          </p>
          {/* A small review indicator, like the one Margin shows during a review, with the note stacked under it so they never overlap. */}
          <div className="hidden flex-col items-end gap-3 sm:flex">
            <p className="hero-rise flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/90 ring-1 ring-white/20 backdrop-blur [--d:900ms]">
              <span aria-hidden className="size-1.5 rounded-full bg-[#4ade80]" /> Review in progress · 3 comments
            </p>
            {/* A pinned note, as a client would leave it. */}
            <div aria-hidden className={`${tile} hidden w-60 animate-note-in p-3.5 [animation-delay:1500ms] lg:block`}>
              <p className="flex items-center gap-2 text-xs text-ink-faint">
                <PinMark n={1} size="sm" /> Dana · Client
              </p>
              <p className="mt-2 text-sm text-ink">Can this headline sit one line higher?</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <HeroTitle />
          <div className="hero-rise mt-10 grid gap-8 [--d:700ms] lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-xl">
              <p className="text-[1.0625rem] text-white/90">
                Review websites, web apps, mobile apps, images and PDFs. Pin feedback to the exact spot, talk it through and
                keep every decision connected to the work.
              </p>
              <p className="mt-3 text-sm text-white/65">
                Your client clicks the spot they mean. You see what to change, talk it through and close it when it’s done.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <ActionLink href="/v2/early-access" tone="light">
                Get early access
              </ActionLink>
              <SecondaryLink href="/v2/product" tone="dark">
                See the product
              </SecondaryLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 Why Margin ---------- */

export function WhyMargin() {
  return (
    <Band labelledBy="why-title">
      {/* Two columns of equal height: the image stretches to the text, so the section has no downward slope. */}
      <div className="grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <div>
          <Label>Why Margin</Label>
          <h2 id="why-title" className="sr-only">
            Why clients’ feedback goes missing
          </h2>
          <ScrubText
            className="mt-6 text-[clamp(1.75rem,1.35rem+1.5vw,2.75rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink"
            lead="Clients don’t give bad feedback. They give it in the wrong place."
            rest="Margin keeps every comment on the work it’s about."
          />
          <p className="mt-8 max-w-xl text-[1.0625rem] text-ink-soft">
            Feedback gets scattered across emails, screenshots and conversations. Margin keeps every comment connected to the
            work it’s about, so teams can understand what needs to change and move forward with clarity.
          </p>
        </div>
        <figure className="min-h-80">
          <Abstract art="blur" sizes="(min-width: 1024px) 30vw, 100vw" className="h-full min-h-80 !rounded-2xl">
            <PinMark n={3} className="absolute left-[38%] top-[40%] animate-pin-drop [animation-delay:400ms]" />
            <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs text-ink-soft backdrop-blur">
              One comment, pinned where it belongs.
            </figcaption>
          </Abstract>
        </figure>
      </div>
    </Band>
  );
}

/* ---------- 04 Review types ---------- */

const types: { slug: string; name: string; body: string; preview: ReactNode }[] = [
  {
    slug: "websites",
    name: "Websites",
    body: "Review live websites with the Margin Chrome extension. Pin comments directly to page elements and keep feedback connected to the actual experience.",
    preview: <><ChromeIcon size={13} /> Live page · Extension</>,
  },
  {
    slug: "web-apps",
    name: "Web apps",
    body: "Review web apps and dashboards screen by screen. Capture feedback on the interface and keep product discussions organised.",
    preview: <>Screen by screen</>,
  },
  {
    slug: "mobile-apps",
    name: "Mobile apps",
    body: "Collect visual feedback on mobile app screens, point to the exact areas that need work and keep every app conversation in one place.",
    preview: <>Per app screen</>,
  },
  {
    slug: "images",
    name: "Images",
    body: "Upload an image and let reviewers pin comments to the exact area they mean.",
    preview: <>Pin · Zoom · Pan</>,
  },
  {
    slug: "pdfs",
    name: "PDFs",
    body: "Comment on specific areas and pages. Keep document feedback organised and easy to follow.",
    preview: <>Page-specific comments</>,
  },
];

export function ReviewTypes() {
  return (
    <Band id="review-types" labelledBy="types-title">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Label>What you can review</Label>
          <Display id="types-title" lead="One way to review" rest="everything you make." className="mt-5 max-w-[18ch]" />
        </div>
        <p className="max-w-sm text-[1.0625rem] text-ink-soft lg:justify-self-end">
          From live websites to individual design files, bring every visual review into one consistent workflow.
        </p>
      </div>
      <ol className="stagger mt-14 border-b border-rule">
        {types.map((t, i) => (
          <li key={t.slug} className="border-t border-rule">
            <Link
              href={`/v2/product#${t.slug}`}
              className="group grid items-baseline gap-x-6 gap-y-2 py-7 sm:grid-cols-[4rem_1fr_1.4fr_auto] sm:py-9"
            >
              <span className="tnum text-sm text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <h3 className={`${type.rowTitle} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 group-focus-visible:translate-x-2`}>
                  {t.name}
                </h3>
                {/* Hover or keyboard focus reveals a small tag about how this kind of work is reviewed. */}
                <span
                  aria-hidden
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-blue-soft px-2.5 py-1 text-xs font-medium text-electric opacity-100 transition-[opacity,transform] duration-300 sm:-translate-y-1 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100 sm:group-focus-visible:translate-y-0 sm:group-focus-visible:opacity-100"
                >
                  {t.preview}
                </span>
              </span>
              <p className="max-w-md text-base text-ink-soft">{t.body}</p>
              <ArrowUpRightIcon
                size={18}
                aria-hidden
                className="hidden text-ink-faint transition-[transform,color] duration-300 group-hover:rotate-45 group-hover:text-electric sm:block"
              />
              <span className="sr-only">Read more about {t.name.toLowerCase()} reviews</span>
            </Link>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/* ---------- 05 Features ---------- */

const pinGlyph = <span className="size-3.5 rounded-[50%_50%_50%_0] bg-current" />;
const features: { title: string; body: string; icon: ReactNode }[] = [
  { title: "Pinned comments", body: "Click the exact spot. A numbered pin keeps the note there.", icon: pinGlyph },
  { title: "One thread per pin", body: "Replies stay with the spot they are about.", icon: <ReplyIcon size={17} /> },
  { title: "Internal notes", body: "Your team talks privately. The client never sees it.", icon: <LockIcon size={16} /> },
  { title: "Review Board", body: "Every comment moves from To do to Done.", icon: <BoardIcon size={17} /> },
  { title: "Chrome extension", body: "Review live websites from your browser.", icon: <ChromeIcon size={17} /> },
  { title: "Activity history", body: "See what changed, who did it and when.", icon: <CheckIcon size={17} /> },
];

/** Minimal: a hairline grid of six features, no cards or demo widgets. */
export function Features() {
  return (
    <Band id="features" labelledBy="features-title">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Label>Features</Label>
          <Display id="features-title" lead="Everything a review needs." rest="Nothing it doesn’t." stack className="mt-5" />
        </div>
        <div className="lg:justify-self-end">
          <SecondaryLink href="/v2#how-it-works">See how a review runs</SecondaryLink>
        </div>
      </div>
      {/* gap-px over a rule-coloured background draws the hairlines between cells. */}
      <ul className="stagger mt-14 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="bg-[#fafafa] p-8 sm:p-10">
            <span aria-hidden className="grid size-11 place-items-center rounded-full bg-blue-soft text-electric">
              {f.icon}
            </span>
            <h3 className={`mt-6 ${type.title}`}>{f.title}</h3>
            <p className="mt-2 max-w-xs text-[0.9375rem] text-ink-soft">{f.body}</p>
          </li>
        ))}
      </ul>
    </Band>
  );
}
