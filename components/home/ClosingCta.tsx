import type { ReactNode } from "react";
import { offer } from "@/content/offer";
import { WaitlistForm } from "../forms/WaitlistForm";
import { OfferList } from "../OfferList";
import { SpotsLine } from "../SpotsLine";
import { Heading, Pill, Section } from "../ui";

/** Closing section on every page: the sticky line, then the Founding 100 offer. */
export function ClosingCta({
  lead = "Never ask",
  rest = (
    <>
      <span className="whitespace-nowrap">“which button?”</span> again.
    </>
  ),
  body = offer.who,
  source = "closing",
}: {
  lead?: string;
  rest?: ReactNode;
  body?: string;
  source?: string;
}) {
  return (
    <Section labelledBy={`cta-${source}`}>
      <div className="grid gap-10 rounded-[28px] bg-card p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-12">
        <div>
          <Pill className="bg-white">{offer.name}</Pill>
          <Heading id={`cta-${source}`} lead={lead} rest={rest} className="mt-5 max-w-[14ch]" />
          <p className="mt-5 max-w-[28rem] text-[1.0625rem] text-ink-soft">{body}</p>
          <div className="mt-8">
            <WaitlistForm source={source} onCard />
            <SpotsLine className="mt-1 max-w-[28rem]" />
          </div>
        </div>
        <OfferList />
      </div>
    </Section>
  );
}
