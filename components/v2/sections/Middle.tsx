import { CheckIcon } from "../../icons";
import { Comment, type CommentData } from "../../pins/Comment";
import { PinMark } from "../../pins/Pin";
import { StatusChip, type Status } from "../../pins/StatusChip";
import { Band, Display, Label, type } from "../kit";
import { tile } from "./Opening";

/* ---------- 06 How it works ---------- */

const steps: { title: string; body: string; status: Status }[] = [
  { title: "Pin it.", body: "Your client clicks the exact spot and says what should change.", status: "To do" },
  { title: "Talk it through.", body: "Reply in the thread. Keep team-only notes private.", status: "In progress" },
  { title: "Close it.", body: "Move it across the board until it is done.", status: "Done" },
];

/** The steps as Margin's own pins on a track that fills as the section scrolls in; each ends on its board status. */
export function HowItWorks() {
  return (
    <Band id="how-it-works" labelledBy="how-title">
      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Label>How it works</Label>
          <Display id="how-title" lead="From first comment" rest="to final approval." stack className="mt-5" />
        </div>
        <p className="max-w-sm text-[1.0625rem] text-ink-soft lg:justify-self-end">
          Three steps, whether the work is a website, an app screen, an image or a PDF.
        </p>
      </div>
      {/* Same closed hairline box as Features; a blue progress line fills along its top edge on scroll. */}
      <ol className="stagger relative mt-14 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-3">
        <span aria-hidden className="track-fill absolute inset-x-0 top-0 z-10 h-0.5 origin-left bg-electric" />
        {steps.map((s, i) => (
          <li key={s.title} className="flex flex-col bg-[#fafafa] p-8 sm:p-10">
            <PinMark n={i + 1} size="lg" tone={s.status === "Done" ? "done" : "shared"} />
            <h3 className={`mt-8 ${type.rowTitle}`}>{s.title}</h3>
            <p className="mt-3 max-w-xs text-base text-ink-soft">{s.body}</p>
            <p className="mt-auto pt-8">
              <span className="sr-only">Status after this step: </span>
              <StatusChip status={s.status} />
            </p>
          </li>
        ))}
      </ol>
    </Band>
  );
}

/* ---------- 07 Collaboration and visibility ---------- */

const teamThread: CommentData = {
  n: 5,
  author: { name: "Dana Okafor", side: "Client" },
  body: "Make the Growth plan the one that stands out.",
  replies: [
    { author: { name: "Lee Park", side: "Team" }, body: "Use the brand blue, not the sale red.", internal: true },
    { author: { name: "Sam Ortiz", side: "Team" }, body: "On it. New version this afternoon." },
  ],
};
// The client's view of the same thread: shared replies only, never internal notes.
const clientThread: CommentData = { ...teamThread, replies: teamThread.replies!.filter((r) => !r.internal) };

export function Collaboration() {
  return (
    <Band id="collaboration" labelledBy="collab-title" className="!pt-0">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <Label>Better together</Label>
        <Display id="collab-title" lead="One conversation for your team." rest="The right view for your client." stack className="mt-5" />
        <p className="mt-6 max-w-xl text-[1.0625rem] text-ink-soft">
          Your team talks privately. Your client sees only what you share.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-rule bg-rule md:grid-cols-2">
        <figure className="bg-[#f2f2f2] p-6 sm:p-10 md:p-12">
          <figcaption className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink-faint">Your team</figcaption>
          <Comment data={teamThread} className="slide-l mt-6 shadow-[0_18px_40px_-28px_rgba(17,17,17,0.3)]" />
        </figure>
        <figure className="bg-[#f2f2f2] p-6 sm:p-10 md:p-12">
          <figcaption className="text-[0.75rem] font-medium uppercase tracking-[0.14em] text-ink-faint">Your client</figcaption>
          <Comment data={clientThread} className="slide-r mt-6 shadow-[0_18px_40px_-28px_rgba(17,17,17,0.3)]" />
        </figure>
      </div>
    </Band>
  );
}

/* ---------- 08 Review Board ---------- */

type Card = { n: number; title: string; source: string; activity: string; status: Status };
const cards: Card[] = [
  { n: 11, title: "Hero image crops the product on mobile", source: "Northwind site · Website", activity: "Today", status: "To do" },
  { n: 14, title: "Swap paragraph 2 and the quote", source: "Annual report · PDF", activity: "Yesterday", status: "To do" },
  { n: 12, title: "Continue is hard to tap on small screens", source: "Ledger app · Mobile app", activity: "2 replies", status: "In progress" },
  { n: 5, title: "Make the Growth plan stand out", source: "Northwind site · Website", activity: "1 internal note", status: "In progress" },
  { n: 17, title: "Revenue chart should start at zero", source: "Ledger dashboard · Web app", activity: "Waiting on Dana", status: "In review" },
  { n: 16, title: "Logo sits too close to the edge", source: "Spring campaign · Image", activity: "Closed Wed", status: "Done" },
  { n: 9, title: "Fix the footer link colour", source: "Northwind site · Website", activity: "Closed Tue", status: "Done" },
];
const columns: Status[] = ["To do", "In progress", "In review", "Done"];

export function ReviewBoardDemo() {
  return (
    <Band id="review-board" labelledBy="board-title" className="!pt-0">
      <Label>One place to move work forward</Label>
      <div className="mt-6">
        <Display id="board-title" lead="Every comment." rest="One clear overview." />
        <p className="mt-6 max-w-xl text-[1.0625rem] text-ink-soft">
          Feedback from websites, web apps, mobile apps and visual files comes together in one Review Board. See what’s
          pending, what’s being reviewed and what’s already done.
        </p>
      </div>

      <figure aria-label="Example Review Board with four status columns" className="grow-in mt-14 rounded-[28px] bg-[#f2f2f2] p-3 sm:p-5">
        <div aria-hidden className="flex flex-wrap items-center gap-2 px-1 pb-4 text-xs">
          <span className="flex min-w-48 flex-1 items-center rounded-full bg-white px-4 py-2 text-ink-faint ring-1 ring-black/5 sm:max-w-xs">
            Search comments
          </span>
          {["All projects", "All sources", "Any status"].map((f) => (
            <span key={f} className="rounded-full bg-white px-3 py-2 text-ink-soft ring-1 ring-black/5">{f} ▾</span>
          ))}
        </div>
        {/* Horizontal on every screen: columns scroll sideways on phones, like the real board. */}
        <div className="-mx-1 flex snap-x gap-3 overflow-x-auto px-1 pb-2">
          {columns.map((col) => {
            const inCol = cards.filter((c) => c.status === col);
            return (
              <section key={col} aria-label={col} className="w-64 shrink-0 snap-start rounded-2xl bg-white/60 p-3 lg:w-auto lg:flex-1">
                <p className="flex items-center justify-between px-1 text-sm font-medium text-ink">
                  {col} <span className="tnum text-ink-faint">{inCol.length}</span>
                </p>
                <ul className="stagger mt-3 space-y-2">
                  {inCol.map((c) => (
                    <li key={c.n} className={`${tile} p-3.5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgba(17,17,17,0.25)]`}>
                      <p className="flex items-start gap-2.5 text-sm text-ink">
                        <PinMark n={c.n} tone={col === "Done" ? "done" : "shared"} size="sm" className="mt-px" />
                        {c.title}
                      </p>
                      <p className="mt-2 text-xs text-ink-faint">{c.source}</p>
                      <p className="mt-3 flex items-center justify-between gap-2 text-xs text-ink-soft">
                        <span className="inline-flex items-center gap-1">
                          {col === "Done" && <CheckIcon size={11} />} {c.activity}
                        </span>
                        <StatusChip status={c.status} />
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </figure>
    </Band>
  );
}
