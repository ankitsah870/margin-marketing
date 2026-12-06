"use client";

import { useState, type ReactNode } from "react";
import { CheckIcon, ChevronLeftIcon, ChevronRightIcon, MinusIcon, PlusIcon } from "../icons";
import { PinMark } from "../pins/Pin";

/* Small, believable pages being reviewed. Real words instead of grey bars; the pin is the point. */

function BrowserFrame({ url, label, children }: { url: string; label: string; children: ReactNode }) {
  return (
    <figure aria-label={label} className="@container overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex items-center gap-3 border-b border-line-soft bg-paper px-4 py-2.5">
        <span className="flex-1 truncate rounded-full bg-surface px-3 py-1 text-xs text-ink-faint">{url}</span>
        <span className="hidden rounded-md bg-pin-soft px-2 py-0.5 text-xs font-medium text-pin-deep sm:inline">
          Reviewing
        </span>
      </div>
      {children}
    </figure>
  );
}

/** Dashed outline Margin draws around the element a comment is pinned to. */
const pinned = "relative outline-2 outline-dashed outline-offset-2 outline-pin";

const plans = [
  { name: "Essentials", price: "$1,200", note: "A clean five-page site", features: ["5 pages", "Copy review"] },
  { name: "Growth", price: "$2,400", note: "For teams ready to scale", features: ["12 pages", "SEO setup"] },
  { name: "Custom", price: "Let’s talk", note: "Bigger launches", features: ["Any size", "Dedicated lead"] },
];

export function BrowserMock({ pin = 5 }: { pin?: number }) {
  return (
    <BrowserFrame url="northwind-studio.com/pricing" label="A design studio's pricing page, with a comment pinned to the Growth plan">
      <div className="p-4 @lg:p-7">
        <div className="flex items-center justify-between gap-4 text-[0.6875rem] @lg:text-xs">
          <span className="text-sm font-semibold tracking-[-0.02em] text-ink">Northwind</span>
          <span className="hidden gap-4 text-ink-faint @lg:flex">
            <span>Work</span>
            <span>Services</span>
            <span className="text-ink">Pricing</span>
            <span>Contact</span>
          </span>
        </div>
        <div className="mt-6 text-center">
          <p className="text-[1.0625rem] font-semibold tracking-[-0.02em] text-ink @lg:text-xl">Website packages</p>
          <p className="mt-1 text-[0.6875rem] text-ink-faint @lg:text-xs">Pick the plan that fits your launch.</p>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 @lg:gap-3">
          {plans.map((p, i) => (
            <div
              key={p.name}
              className={`rounded-xl border border-line-soft bg-surface p-2.5 @lg:p-4 ${i === 1 ? `${pinned} bg-pin-soft/30` : ""}`}
            >
              <p className="text-[0.6875rem] font-medium text-ink @lg:text-xs">{p.name}</p>
              <p className="mt-1 text-sm font-semibold tracking-[-0.02em] text-ink @lg:text-lg">{p.price}</p>
              <p className="mt-1 hidden text-[0.6875rem] leading-snug text-ink-faint @xl:block">{p.note}</p>
              <ul className="mt-2 hidden space-y-1 text-[0.6875rem] text-ink-soft @xl:block">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-1">
                    <CheckIcon size={10} className="text-done" /> {f}
                  </li>
                ))}
              </ul>
              <span className="mt-3 block rounded-full bg-ink py-1 text-center text-[0.625rem] font-medium text-white @lg:text-[0.6875rem]">
                Choose
              </span>
              {i === 1 && <PinMark n={pin} className="absolute -right-3 -top-3" />}
            </div>
          ))}
        </div>
      </div>
    </BrowserFrame>
  );
}

const revenue = [
  ["Jan", 42],
  ["Feb", 58],
  ["Mar", 50],
  ["Apr", 66],
  ["May", 61],
  ["Jun", 74],
  ["Jul", 30],
  ["Aug", 68],
] as const;

export function DashboardMock({ pin = 17 }: { pin?: number }) {
  return (
    <BrowserFrame url="app.ledger.io/dashboard" label="A web app dashboard with a comment pinned to the revenue chart">
      <div className="grid grid-cols-[1fr] @lg:grid-cols-[7.5rem_1fr]">
        <nav aria-hidden className="hidden space-y-1.5 border-r border-line-soft p-3 text-xs @lg:block">
          <p className="mb-3 text-sm font-semibold tracking-[-0.02em] text-ink">Ledger</p>
          {["Overview", "Revenue", "Customers", "Reports"].map((l, i) => (
            <p key={l} className={`rounded-md px-2 py-1 ${i === 0 ? "bg-pin-soft text-pin-deep" : "text-ink-faint"}`}>
              {l}
            </p>
          ))}
        </nav>
        <div className="p-3 @lg:p-5">
          <div className="grid grid-cols-3 gap-2 @lg:gap-3">
            {[
              ["Revenue", "$48.2k"],
              ["Customers", "1,284"],
              ["Churn", "2.1%"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-line-soft p-2.5 @lg:p-3">
                <p className="text-[0.625rem] text-ink-faint @lg:text-xs">{k}</p>
                <p className="tnum mt-0.5 text-sm font-semibold tracking-[-0.02em] text-ink @lg:text-base">{v}</p>
              </div>
            ))}
          </div>
          <div className={`mt-3 rounded-xl border border-line-soft p-3 @lg:mt-4 ${pinned}`}>
            <p className="text-[0.6875rem] font-medium text-ink @lg:text-xs">Revenue by month</p>
            <div className="mt-3 flex h-24 items-end gap-1.5 @lg:h-28 @lg:gap-2">
              {revenue.map(([m, h]) => (
                <span key={m} className="flex flex-1 flex-col items-center gap-1" style={{ height: "100%" }}>
                  <span className="mt-auto w-full rounded-t-md bg-pin/55" style={{ height: `${h}%` }} />
                  <span className="text-[0.5625rem] text-ink-faint">{m}</span>
                </span>
              ))}
            </div>
            <PinMark n={pin} className="absolute -right-3 -top-3" />
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

export function PhoneMock({ pin = 6 }: { pin?: number }) {
  return (
    <figure
      aria-label="A mobile app sign-up screen, with a comment pinned to the Continue button"
      className="mx-auto w-[15rem] rounded-[2.25rem] border-[6px] border-ink bg-surface p-4 pb-6"
    >
      <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-ink/90" />
      <p className="text-base font-semibold tracking-[-0.02em] text-ink">Create your account</p>
      <p className="mt-0.5 text-[0.6875rem] text-ink-faint">Start tracking expenses in a minute.</p>
      <div className="mt-5 space-y-3">
        {[
          ["Name", "Sam Ortiz"],
          ["Email", "sam@northwind.studio"],
          ["Password", "••••••••"],
        ].map(([f, v]) => (
          <div key={f}>
            <span className="text-[0.6875rem] text-ink-faint">{f}</span>
            <span className="mt-1 block truncate rounded-lg border border-line px-2.5 py-1.5 text-xs text-ink">{v}</span>
          </div>
        ))}
      </div>
      <div className="relative mt-6">
        <span className={`block rounded-lg bg-pin py-2 text-center text-xs font-medium text-white ${pinned}`}>
          Continue
        </span>
        <PinMark n={pin} className="absolute -right-3 -top-4" />
      </div>
      <p className="mt-4 text-center text-[0.6875rem] text-ink-faint">
        Have an account? <span className="text-ink">Log in</span>
      </p>
    </figure>
  );
}

const zoomLevels = [100, 150, 200];

export function ImageMock({ pin = 7 }: { pin?: number }) {
  const [z, setZ] = useState(0);
  const scale = zoomLevels[z] / 100;
  return (
    <figure aria-label="A product photo with a comment pinned to the shadow under the bottle" className="space-y-3">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-[#e7ddd3]">
        <div
          className="absolute inset-0 origin-[58%_72%] transition-transform duration-300"
          style={{ transform: `scale(${scale})` }}
        >
          {/* Simple product shot: backdrop, bottle, shadow */}
          <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[#d6c8b9]" />
          <div className="absolute bottom-[24%] left-[50%] h-[12%] w-[34%] -translate-x-1/2 rounded-[50%] bg-[#5b4a3d]/45 blur-[6px]" />
          <div className="absolute bottom-[28%] left-[50%] h-[52%] w-[16%] -translate-x-1/2 rounded-t-[40%] rounded-b-xl bg-[#2f5d50]" />
          <div className="absolute bottom-[74%] left-[50%] h-[10%] w-[7%] -translate-x-1/2 rounded-t-md bg-[#1d3b33]" />
          <div className="absolute bottom-[44%] left-[50%] h-[12%] w-[11%] -translate-x-1/2 rounded-sm bg-[#efe6da]" />
          <span
            className="absolute bottom-[26%] left-[64%]"
            style={{ transform: `scale(${1 / scale})`, transformOrigin: "0 100%" }}
          >
            <PinMark n={pin} />
          </span>
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm text-ink-soft">
        <button
          type="button"
          aria-label="Zoom out"
          disabled={z === 0}
          onClick={() => setZ((v) => Math.max(0, v - 1))}
          className="grid size-8 place-items-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <MinusIcon size={14} />
        </button>
        <span className="tnum w-14 text-center" aria-live="polite">
          {zoomLevels[z]}%
        </span>
        <button
          type="button"
          aria-label="Zoom in"
          disabled={z === zoomLevels.length - 1}
          onClick={() => setZ((v) => Math.min(zoomLevels.length - 1, v + 1))}
          className="grid size-8 place-items-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <PlusIcon size={14} />
        </button>
        <span className="ml-3 text-ink-faint">The pin stays on the shadow as you zoom.</span>
      </div>
    </figure>
  );
}

/** Four pages of a short report; the comment lives on page 3. */
const pdfPages = [
  { title: "Annual report 2026", body: ["Northwind Studio", "A year of launches, partners and new work."] },
  { title: "Contents", body: ["1. Our year", "2. Client work", "3. Results", "4. What’s next"] },
  {
    title: "Results",
    body: [
      "We launched 18 websites and 4 apps this year, most of them for returning clients.",
      "Most projects shipped in under six weeks, from first draft to launch.",
    ],
    quote: "We doubled our reach without doubling the team.",
    pin: 8,
  },
  { title: "What’s next", body: ["More product work, two new hires, and a studio in Lisbon."] },
];

export function PdfMock({ start = 3 }: { start?: number }) {
  const [page, setPage] = useState(start);
  const total = pdfPages.length;
  const p = pdfPages[page - 1];
  return (
    <figure aria-label="A PDF report with a comment pinned to a paragraph on page 3" className="space-y-3">
      <div className="rounded-2xl border border-line bg-paper p-4 sm:p-6">
        <div className="relative mx-auto aspect-[1/1.2] max-w-[22rem] rounded-md bg-surface p-6 text-left shadow-[0_1px_2px_rgba(26,29,46,0.12)]">
          <p className="text-[0.625rem] text-ink-faint">Northwind Studio</p>
          <p className="mt-2 text-base font-semibold tracking-[-0.02em] text-ink">{p.title}</p>
          <div className="mt-3 space-y-2.5 text-[0.6875rem] leading-relaxed text-ink-soft">
            {p.body.map((line, i) => (
              <p key={line} className={p.pin && i === 1 ? `rounded-sm ${pinned}` : ""}>
                {line}
              </p>
            ))}
            {p.quote && <p className="border-l-2 border-line pl-3 italic text-ink">“{p.quote}”</p>}
          </div>
          {p.pin && <PinMark n={p.pin} className="absolute right-3 top-[42%]" />}
        </div>
      </div>
      <div className="flex items-center gap-1 text-sm text-ink-soft">
        <button
          type="button"
          aria-label="Previous page"
          disabled={page === 1}
          onClick={() => setPage((v) => v - 1)}
          className="grid size-8 place-items-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <ChevronLeftIcon size={14} />
        </button>
        <span className="tnum w-24 text-center" aria-live="polite">
          Page {page} of {total}
        </span>
        <button
          type="button"
          aria-label="Next page"
          disabled={page === total}
          onClick={() => setPage((v) => v + 1)}
          className="grid size-8 place-items-center rounded-full border border-line bg-surface disabled:opacity-40"
        >
          <ChevronRightIcon size={14} />
        </button>
        <span className="ml-3 text-ink-faint">{p.pin ? "1 comment on this page" : "No comments on this page"}</span>
      </div>
    </figure>
  );
}
