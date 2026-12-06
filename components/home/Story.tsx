import { CheckIcon, LockIcon } from "../icons";
import { PinMark } from "../pins/Pin";
import { Heading, Pill, Section } from "../ui";

/**
 * One round of feedback, told twice. A familiar scenario, not a customer claim:
 * the same 14 changes arrive scattered, then arrive pinned.
 */

const scattered = [
  { time: "9:14", where: "WhatsApp", what: "the button on the second page looks off??" },
  { time: "11:40", where: "Email", what: "Re: Re: Fwd: website v3. See attached, points 4 to 9." },
  { time: "14:02", where: "Screenshot", what: "IMG_2291.png, with a red circle around… something." },
  { time: "16:55", where: "PDF", what: "brand_feedback_FINAL_v2.pdf, arrows on pages 3 and 7." },
];

export function Story() {
  return (
    <Section labelledBy="story-title">
      <Pill>A familiar Friday</Pill>
      <div className="mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Heading id="story-title" lead="Dana has 14 changes." rest="They arrive four different ways." className="max-w-[18ch]" />
        <p className="max-w-[26rem] text-[1.0625rem] text-ink-soft lg:justify-self-end">
          Dana is the client. Sam is the designer who has to make sense of it all. Here is the same round of feedback,
          twice.
        </p>
      </div>

      <div className="mt-12 grid gap-3 lg:grid-cols-2">
        {/* Without Margin */}
        <article className="slide-l flex flex-col justify-between gap-8 rounded-3xl bg-card p-6 sm:p-8">
          <div>
            <h3 className="text-[1.375rem] font-medium tracking-[-0.02em] text-ink">Without Margin</h3>
            <ol className="mt-6 space-y-2.5">
              {scattered.map((s) => (
                <li key={s.time} className="grid grid-cols-[3.25rem_1fr] gap-3 rounded-2xl bg-white p-4">
                  <span className="tnum pt-0.5 text-sm text-ink-faint">{s.time}</span>
                  <span>
                    <span className="block text-sm font-medium text-ink">{s.where}</span>
                    <span className="mt-0.5 block text-base text-ink-soft">{s.what}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <p className="text-[1.0625rem] text-ink">
            Sam spends Friday evening matching messages to screens. On Monday, Sam still has to ask{" "}
            <span className="font-medium">“which button?”</span>
          </p>
        </article>

        {/* With Margin */}
        <article className="slide-r flex flex-col justify-between gap-8 rounded-3xl bg-ink p-6 text-white sm:p-8">
          <div>
            <h3 className="text-[1.375rem] font-medium tracking-[-0.02em]">With Margin</h3>
            <ol className="mt-6 space-y-2.5">
              <li className="flex gap-3 rounded-2xl bg-white/[0.07] p-4">
                <PinMark n={14} size="sm" className="mt-0.5" />
                <span className="text-base text-white/85">
                  Dana opens one review link and pins all 14 comments right on the site, the PDF and the app screens.
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-white/[0.07] p-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-note text-ink">
                  <LockIcon size={13} />
                </span>
                <span className="text-base text-white/85">
                  Sam replies in each thread. One photo has a licensing problem, so the team sorts it out in an internal
                  note Dana never sees.
                </span>
              </li>
              <li className="flex gap-3 rounded-2xl bg-white/[0.07] p-4">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-done text-white">
                  <CheckIcon size={13} />
                </span>
                <span className="text-base text-white/85">
                  Every comment moves across the Review Board as the work happens.
                </span>
              </li>
            </ol>
          </div>
          <div>
            <div className="flex flex-wrap gap-2" aria-label="Status on Monday">
              <span className="rounded-md bg-done px-2 py-0.5 text-sm font-medium">11 Done</span>
              <span className="rounded-md bg-pin px-2 py-0.5 text-sm font-medium">2 In review</span>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-sm font-medium">1 To do</span>
            </div>
            <p className="mt-4 text-[1.0625rem]">
              By Monday lunch, 11 of 14 are done. Nobody asked <span className="font-medium">“which button?”</span>
            </p>
          </div>
        </article>
      </div>
    </Section>
  );
}
