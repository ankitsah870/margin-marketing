import Link from "next/link";
import { photos } from "@/content/photos";
import { BrowserMock } from "../demos/mocks";
import { Comment, type CommentData } from "../pins/Comment";
import { PinMark } from "../pins/Pin";
import { StatusChip } from "../pins/StatusChip";
import { ActionLink, Heading, PhotoCard, Pill } from "../ui";

const thread: CommentData = {
  n: 5,
  author: { name: "Dana Okafor", side: "Client" },
  body: "Make the Growth plan the one that stands out.",
  status: "In progress",
  replies: [{ author: { name: "Sam Ortiz", side: "Team" }, body: "On it. New version this afternoon." }],
};

/** Floating activity row, like a notification from the workspace. */
function Activity({
  n,
  tone,
  who,
  what,
  delay,
}: {
  n: number;
  tone: "shared" | "internal";
  who: string;
  what: string;
  delay: number;
}) {
  return (
    <div
      className="flex animate-note-in items-center gap-3 rounded-2xl bg-white/95 p-3 pr-4 shadow-[0_12px_30px_-12px_rgba(21,22,26,0.35)] backdrop-blur"
      style={{ animationDelay: `${delay}ms` }}
    >
      <PinMark n={n} tone={tone} size="sm" />
      <p className="text-sm leading-tight">
        <span className="block font-medium text-ink">{who}</span>
        <span className="text-ink-faint">{what}</span>
      </p>
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-6 pt-10 text-center sm:pt-16">
      <Pill className="hero-rise">
        Visual feedback<span className="hidden sm:inline"> for websites, web apps, mobile apps and files</span>
      </Pill>
      <Heading
        as="h1"
        id="hero-title"
        lead="Feedback that stays"
        rest="with the work."
        stacked
        className="hero-words mx-auto mt-6 max-w-[11ch] sm:max-w-none"
      />
      <p className="hero-rise [--d:520ms] mx-auto mt-6 max-w-[34rem] text-lg text-ink-soft">
        Your client clicks the exact spot they mean and leaves a comment. You see what to change, talk it through, and
        track it until it’s done.
      </p>
      {/* Introduce first; early access is the secondary path. */}
      <div className="hero-rise [--d:620ms] mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
        <ActionLink href="#review-types">See how Margin works</ActionLink>
        <Link
          href="/waitlist"
          className="rounded-full border border-line bg-surface px-5 py-3 text-[0.9375rem] font-medium text-ink transition-[background-color,transform] hover:bg-card active:scale-[0.97]"
        >
          Get early access
        </Link>
      </div>

      {/* Two cards: the people (photo + their activity) and the work (a real page under review). */}
      <div className="mt-12 grid gap-3 text-left lg:grid-cols-[0.85fr_1.6fr]">
        <PhotoCard
          photo={photos.hero}
          sizes="(min-width: 1024px) 34vw, 100vw"
          priority
          className="hero-rise [--d:760ms] min-h-[24rem] lg:min-h-[32rem]"
        >
          <div className="absolute inset-x-4 bottom-4 space-y-2">
            <Activity n={5} tone="shared" who="Dana Okafor" what="commented on the pricing page" delay={1250} />
            <Activity n={6} tone="internal" who="Lee Park" what="added an internal note" delay={1400} />
          </div>
        </PhotoCard>

        <div className="hero-rise [--d:880ms] @container relative overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#dfe5f4_0%,#eef1f8_55%,#f5f5f7_100%)] p-4 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-ink">Northwind site</p>
            <span className="flex gap-1.5">
              <StatusChip status="To do" />
              <StatusChip status="In progress" />
              <span className="hidden sm:inline-flex">
                <StatusChip status="Done" />
              </span>
            </span>
          </div>
          <div className="mt-5 shadow-[0_30px_60px_-30px_rgba(21,22,26,0.35)] @xl:mr-24">
            <BrowserMock />
          </div>
          <div
            className="mt-3 animate-note-in @xl:absolute @xl:bottom-8 @xl:right-8 @xl:mt-0 @xl:w-[16rem]"
            style={{ animationDelay: "1550ms" }}
          >
            <Comment data={thread} className="shadow-[0_24px_50px_-20px_rgba(21,22,26,0.35)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
