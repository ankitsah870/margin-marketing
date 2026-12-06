import type { Metadata } from "next";
import { WaitlistForm } from "@/components/forms/WaitlistForm";
import { OfferList } from "@/components/OfferList";
import { SpotsLine } from "@/components/SpotsLine";
import { Heading, Pill } from "@/components/ui";
import { offer } from "@/content/offer";

export const metadata: Metadata = {
  title: "Join the Founding 100",
  description:
    "The first 100 teams get Margin free during early access, a founding price locked for life, and a setup call for their first review.",
};

const next = [
  { title: "Save your spot", body: "We confirm it by email. No newsletter, no drip campaign." },
  {
    title: "Book your setup call",
    body: "30 minutes to set up your first project and invite your client together.",
  },
  { title: "Run your first review", body: "Your client pins comments on the work. You track them to done." },
];

export default function WaitlistPage() {
  return (
    <div className="pb-14 pt-10 sm:pt-16">
      <div className="grid gap-10 rounded-[28px] bg-card p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:p-12">
        <div>
          <Pill className="bg-white">First {offer.spots} teams only</Pill>
          <Heading as="h1" id="waitlist-title" lead="Join the" rest="Founding 100." className="mt-5 max-w-[12ch]" />
          <p className="mt-5 max-w-[30rem] text-[1.0625rem] text-ink-soft">{offer.who}</p>
          <div className="mt-8">
            <WaitlistForm source="waitlist-page" onCard />
            <SpotsLine className="mt-1 max-w-[30rem]" />
          </div>
          <p className="mt-2 max-w-[30rem] text-sm text-ink-faint">
            We only use your email for your invite, your setup call and important product updates.
          </p>
        </div>
        <OfferList />
      </div>

      <h2 className="mt-14 text-[1.5rem] font-medium tracking-[-0.03em] text-ink">What happens next</h2>
      <ol className="mt-6 grid gap-3 md:grid-cols-3">
        {next.map((n, i) => (
          <li key={n.title} className="rounded-3xl bg-card p-6">
            <span className="tnum text-sm text-ink-faint">Step {i + 1}</span>
            <h3 className="mt-2 text-[1.125rem] font-medium text-ink">{n.title}</h3>
            <p className="mt-1 text-base text-ink-soft">{n.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
