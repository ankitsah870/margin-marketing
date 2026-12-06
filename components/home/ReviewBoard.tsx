"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { CheckIcon, ChevronDownIcon, GripIcon } from "../icons";
import { PinMark } from "../pins/Pin";
import { statuses, StatusChip, type Status } from "../pins/StatusChip";
import { Heading, Pill, Section } from "../ui";

type Source = "Website" | "Web app" | "Mobile app" | "Image" | "PDF";

type Card = { n: number; text: string; project: string; source: Source; status: Status };

const initialCards: Card[] = [
  { n: 11, text: "Hero image crops the product on mobile", project: "Northwind site", source: "Website", status: "To do" },
  { n: 14, text: "Swap paragraph 2 and the quote", project: "Annual report", source: "PDF", status: "To do" },
  { n: 12, text: "Continue is hard to tap on small phones", project: "Ledger app", source: "Mobile app", status: "In progress" },
  { n: 15, text: "Make the Growth plan stand out", project: "Northwind site", source: "Website", status: "In progress" },
  { n: 17, text: "Revenue chart should start at zero", project: "Ledger dashboard", source: "Web app", status: "In review" },
  { n: 13, text: "Shadow under the bottle feels heavy", project: "Spring campaign", source: "Image", status: "In review" },
  { n: 16, text: "Logo sits too close to the edge", project: "Spring campaign", source: "Image", status: "Done" },
];

const sources: ("All" | Source)[] = ["All", "Website", "Web app", "Mobile app", "Image", "PDF"];

/** "Move to" menu for a card. Custom because a native select's open list can't be styled to match the site. */
function StatusMenu({ n, status, onPick }: { n: number; status: Status; onPick: (s: Status) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      const outside = e instanceof MouseEvent && !ref.current?.contains(e.target as Node);
      if (outside || (e instanceof KeyboardEvent && e.key === "Escape")) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label={`Status for comment ${n}: ${status}. Change status`}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full cursor-pointer items-center justify-between rounded-lg bg-card px-2.5 py-1.5 text-xs text-ink-soft transition-colors hover:bg-card-deep"
      >
        Move to…
        <ChevronDownIcon size={12} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul className="absolute inset-x-0 top-full z-30 mt-1 animate-note-in rounded-xl bg-surface p-1 shadow-[0_16px_40px_-16px_rgba(21,22,26,0.45)] ring-1 ring-line">
          {statuses.map((s) => (
            <li key={s}>
              <button
                type="button"
                aria-current={s === status ? "true" : undefined}
                onClick={() => {
                  onPick(s);
                  setOpen(false);
                }}
                className="flex w-full cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 text-left hover:bg-card"
              >
                <StatusChip status={s} />
                {s === status && <CheckIcon size={12} className="text-ink-soft" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReviewBoard() {
  const [cards, setCards] = useState(initialCards);
  const [filter, setFilter] = useState<"All" | Source>("All");
  const [dragging, setDragging] = useState<number | null>(null);
  const [over, setOver] = useState<Status | null>(null);
  const [announce, setAnnounce] = useState("");

  function move(n: number, status: Status) {
    setCards((cs) => cs.map((c) => (c.n === n ? { ...c, status } : c)));
    setAnnounce(`Comment ${n} moved to ${status}.`);
  }

  function onDrop(e: DragEvent, status: Status) {
    e.preventDefault();
    const n = Number(e.dataTransfer.getData("text/plain"));
    if (n) move(n, status);
    setDragging(null);
    setOver(null);
  }

  const shown = cards.filter((c) => filter === "All" || c.source === filter);

  return (
    <Section labelledBy="board-title">
      <div className="rounded-[28px] bg-card p-4 sm:p-8 lg:p-10">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <Pill className="bg-white">Review Board</Pill>
            <Heading id="board-title" lead="Every comment," rest="on one board." className="mt-5" />
          </div>
          <p className="max-w-[26rem] text-[1.0625rem] text-ink-soft lg:justify-self-end">
            Feedback from every project and every kind of review lands in one place. Drag a card, or change its status
            from the menu on the card. It works, so try it.
          </p>
        </div>

        {/* Filter chips: an outline + check mark so they read as toggles, not labels. */}
        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by source">
          <span className="mr-1 text-sm text-ink-faint">Show</span>
          {sources.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={filter === s}
              onClick={() => setFilter(s)}
              className={[
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
                filter === s
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink-soft hover:border-ink-faint hover:text-ink",
              ].join(" ")}
            >
              {filter === s && <CheckIcon size={13} />}
              {s === "All" ? "All sources" : s}
            </button>
          ))}
        </div>

        <div className="stagger mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {statuses.map((status) => {
            const col = shown.filter((c) => c.status === status);
            return (
              <section
                key={status}
                aria-label={status}
                onDragOver={(e) => {
                  e.preventDefault();
                  setOver(status);
                }}
                onDragLeave={() => setOver((o) => (o === status ? null : o))}
                onDrop={(e) => onDrop(e, status)}
                className={[
                  "min-h-52 rounded-3xl p-2.5 transition-colors",
                  over === status ? "bg-pin-soft ring-2 ring-pin" : "bg-card-deep",
                ].join(" ")}
              >
                <header className="flex items-center justify-between px-2 pb-3 pt-1.5">
                  <StatusChip status={status} />
                  <span className="tnum text-sm text-ink-faint">{col.length}</span>
                </header>
                <ul className="space-y-2">
                  {col.map((c) => (
                    <li
                      key={c.n}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData("text/plain", String(c.n));
                        e.dataTransfer.effectAllowed = "move";
                        setDragging(c.n);
                      }}
                      onDragEnd={() => {
                        setDragging(null);
                        setOver(null);
                      }}
                      className={[
                        "group relative cursor-grab rounded-2xl bg-white p-3.5 has-[[aria-expanded=true]]:z-30 transition-[opacity,box-shadow,transform] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-14px_rgba(21,22,26,0.35)] active:cursor-grabbing",
                        dragging === c.n ? "opacity-40" : "",
                      ].join(" ")}
                    >
                      <div className="flex items-start gap-2.5">
                        <PinMark n={c.n} size="sm" tone={c.status === "Done" ? "done" : "shared"} />
                        <p className="flex-1 text-[0.9375rem] font-medium leading-[1.4] text-ink">{c.text}</p>
                        <GripIcon size={14} className="mt-1 shrink-0 text-ink-faint opacity-0 group-hover:opacity-100" />
                      </div>
                      <p className="mt-2 pl-[2.125rem] text-[0.8125rem] text-ink-faint">
                        {c.project}, {c.source}
                      </p>
                      <div className="mt-3">
                        <StatusMenu n={c.n} status={c.status} onPick={(s) => move(c.n, s)} />
                      </div>
                    </li>
                  ))}
                  {col.length === 0 && (
                    <li className="rounded-2xl border border-dashed border-line px-3 py-6 text-center text-xs text-ink-faint">
                      Drop a comment here
                    </li>
                  )}
                </ul>
              </section>
            );
          })}
        </div>
        <p className="sr-only" aria-live="polite">
          {announce}
        </p>
      </div>
    </Section>
  );
}
