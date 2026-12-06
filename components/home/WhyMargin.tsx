import Link from "next/link";
import { photos } from "@/content/photos";
import { ArrowUpRightIcon } from "../icons";
import { PinMark } from "../pins/Pin";
import { StatusChip } from "../pins/StatusChip";
import { Heading, PhotoCard, Pill, Section } from "../ui";
import { TeamClientCard } from "./TeamClient";

const history = [
  { who: "Dana", what: "left comment 11", when: "Mon" },
  { who: "Sam", what: "replied and added a note", when: "Tue" },
  { who: "Sam", what: "moved it to In review", when: "Wed" },
];

export function WhyMargin() {
  return (
    <Section labelledBy="why-title">
      <Pill>Why teams choose Margin</Pill>
      <div className="mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Heading
          id="why-title"
          lead="Built for the"
          rest={
            <>
              <span className="whitespace-nowrap">back-and-forth</span> of review.
            </>
          }
          className="max-w-[16ch]"
        />
        <p className="max-w-[24rem] text-[1.0625rem] text-ink-soft lg:justify-self-end">
          Every comment keeps its place, its conversation and its status until the change is done.
        </p>
      </div>

      <div className="stagger mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <div className="lg:row-span-2">
          <TeamClientCard />
        </div>

        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-card p-7">
          <h3 className="text-[1.375rem] font-medium tracking-[-0.02em] text-ink">Comments with context</h3>
          <div aria-hidden className="relative rounded-2xl bg-white p-5">
            <span className="block h-2 w-20 rounded-full bg-line" />
            <span className="relative mt-4 inline-block rounded-full border-2 border-dashed border-pin p-1">
              <span className="block rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-white">Book a call</span>
              <PinMark n={4} size="sm" className="absolute -right-3 -top-3" />
            </span>
          </div>
          <p className="text-base text-ink-soft">
            A pin marks the exact element, screen area or PDF line. Nobody asks “which button?” again.
          </p>
        </div>

        <PhotoCard
          photo={photos.agencies}
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw"
          className="min-h-[22rem] md:row-span-2"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <Link
            href="/for/agencies"
            className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-white"
          >
            <span className="text-[1.25rem] font-medium leading-tight tracking-[-0.02em]">
              Share each project with the client it’s for.
            </span>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink">
              <ArrowUpRightIcon size={16} />
              <span className="sr-only">Margin for agencies</span>
            </span>
          </Link>
        </PhotoCard>

        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-card p-7">
          <h3 className="text-[1.375rem] font-medium tracking-[-0.02em] text-ink">Activity history</h3>
          <ol className="space-y-2.5">
            {history.map((h, i) => (
              <li key={i} className="flex items-center justify-between gap-3 rounded-xl bg-white px-3.5 py-2.5 text-sm">
                <span className="text-ink">
                  <span className="font-medium">{h.who}</span> <span className="text-ink-soft">{h.what}</span>
                </span>
                <span className="text-ink-faint">{h.when}</span>
              </li>
            ))}
          </ol>
          <div className="flex items-center justify-between text-base text-ink-soft">
            See who changed what, and when.
            <StatusChip status="In review" />
          </div>
        </div>
      </div>
    </Section>
  );
}
