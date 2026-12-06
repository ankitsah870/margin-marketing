"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { reviewTypes } from "@/content/reviewTypes";
import { stageComments } from "../demos/stageComments";
import { WorkMock } from "../demos/WorkMock";
import { Comment } from "../pins/Comment";
import { Heading, Pill, Section, TextLink } from "../ui";

export function ReviewTypes() {
  const [index, setIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = reviewTypes[index];

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const last = reviewTypes.length - 1;
    let next = index;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setIndex(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <Section id="review-types" labelledBy="types-title">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <Pill>Review types</Pill>
          <Heading id="types-title" lead="Same pins," rest="whatever you’re reviewing." className="mt-5 max-w-[15ch]" />
        </div>
        <p className="max-w-[26rem] text-[1.0625rem] text-ink-soft lg:justify-self-end">
          Pins, threads and statuses work the same way on a website, a web app or dashboard, a mobile screen, an image or a PDF. Your
          clients learn it once.
        </p>
      </div>

      <div className="mt-10 rounded-[28px] bg-card p-3 sm:p-5">
        <div
          role="tablist"
          aria-label="Kinds of work"
          onKeyDown={onKeyDown}
          className="flex flex-wrap gap-1 rounded-3xl bg-white p-1 sm:inline-flex sm:flex-nowrap sm:rounded-full"
        >
          {reviewTypes.map((t, i) => (
            <button
              key={t.slug}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`tab-${t.slug}`}
              aria-selected={i === index}
              aria-controls={`panel-${t.slug}`}
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className={[
                "shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-[0.9375rem] font-medium transition-colors",
                i === index ? "bg-ink text-white" : "text-ink-soft hover:text-ink",
              ].join(" ")}
            >
              {t.tab}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id={`panel-${current.slug}`}
          aria-labelledby={`tab-${current.slug}`}
          className="stagger mt-4 grid gap-4 lg:grid-cols-[1.65fr_1fr]"
        >
          <div className="min-h-[22rem] rounded-3xl bg-white p-4 sm:p-6">
            <div key={current.slug} className="animate-note-in"><WorkMock type={current.slug} /></div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-6">
            <div>
              <h3 className="text-[1.375rem] font-medium tracking-[-0.02em] text-ink">{current.title}</h3>
              <p className="mt-2 text-base text-ink-soft">{current.stageCaption}</p>
            </div>
            <Comment key={current.slug} data={stageComments[current.slug]} className="animate-note-in bg-card! border-transparent!" />
            <TextLink href={`/reviews/${current.slug}`}>{current.linkLabel}</TextLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
