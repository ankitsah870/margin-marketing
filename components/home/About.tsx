import { photos } from "@/content/photos";
import { BoardIcon, ChromeIcon, LockIcon } from "../icons";
import { PinMark } from "../pins/Pin";
import { ScrubText } from "../ScrubText";
import { ActionLink, PhotoCard, Pill, Section } from "../ui";

const facts = [
  { value: "5", label: "kinds of work to review" },
  { value: "4", label: "statuses from To do to Done" },
  { value: "2", label: "views: team and client" },
  { value: "1", label: "board for every project" },
];

/** Three tilted thumbnails: an app screen, an image and a PDF page. */
function Fan() {
  const base =
    "absolute top-0 h-36 w-28 rounded-2xl bg-white p-2 shadow-[0_18px_40px_-18px_rgba(21,22,26,0.45)] ring-1 ring-black/5";
  return (
    <div aria-hidden className="relative mx-auto h-40 w-64">
      <div className={`${base} left-0 -rotate-[10deg]`}>
        <div className="h-full rounded-xl border-[3px] border-ink p-2">
          <span className="block h-1.5 w-10 rounded-full bg-ink/70" />
          <span className="mt-2 block h-4 rounded bg-line" />
          <span className="mt-1.5 block h-4 rounded bg-line" />
          <span className="mt-3 block h-4 rounded bg-pin/80" />
        </div>
      </div>
      <div className={`${base} left-[4.5rem] -top-2 z-10 rotate-[2deg]`}>
        <div className="relative h-full overflow-hidden rounded-xl bg-[#e7ddd3]">
          <span className="absolute bottom-0 h-2/5 w-full bg-[#d6c8b9]" />
          <span className="absolute bottom-[28%] left-1/2 h-1/2 w-5 -translate-x-1/2 rounded-t-lg bg-[#2f5d50]" />
          <PinMark n={7} size="sm" className="absolute right-2 top-2" />
        </div>
      </div>
      <div className={`${base} left-36 rotate-[12deg]`}>
        <div className="h-full rounded-xl bg-card p-2.5">
          <span className="block h-2 w-12 rounded-full bg-ink/70" />
          {[90, 80, 95, 60, 85, 70].map((w, i) => (
            <span key={i} className="mt-1.5 block h-1 rounded-full bg-line" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <Section labelledBy="about-title">
      <div className="grid gap-6 lg:grid-cols-[1fr_2.2fr]">
        <div>
          <Pill>Why Margin</Pill>
        </div>
        <ScrubText
          id="about-title"
          className="text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-medium leading-[1.2] tracking-[-0.03em] text-ink"
          lead="Clients don’t give bad feedback. They give it in the wrong place."
          rest="A message in chat, a screenshot in email, a note in a PDF. Margin puts every comment on the website, dashboard, app screen, image or PDF it’s about."
        />
      </div>

      <div className="stagger mt-12 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <div className="flex min-h-[24rem] flex-col justify-between rounded-3xl bg-card p-7">
          <span className="grid size-11 place-items-center rounded-full bg-white">
            <PinMark n={1} size="sm" />
          </span>
          <div>
            <p className="text-[1.0625rem] leading-normal text-ink">
              Create a project, share it with your client, and collect comments right on the work. Your team replies in
              the same thread.
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
              <li className="flex items-center gap-1.5">
                <ChromeIcon size={15} /> Chrome extension
              </li>
              <li className="flex items-center gap-1.5">
                <LockIcon size={15} /> Internal notes
              </li>
              <li className="flex items-center gap-1.5">
                <BoardIcon size={15} /> Review Board
              </li>
            </ul>
            <div className="mt-7">
              <ActionLink href="#review-types">See how Margin works</ActionLink>
            </div>
          </div>
        </div>

        <PhotoCard photo={photos.reviewer} sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw" className="min-h-[24rem]">
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/5 to-black/80" />
          <p className="absolute left-6 top-6 text-[1.625rem] font-medium tracking-[-0.03em] text-white">
            Live website review
          </p>
          <PinMark n={2} className="absolute left-[30%] top-[48%] animate-pin-drop [animation-delay:300ms]" />
          <PinMark n={3} tone="internal" className="absolute left-[62%] top-[62%] animate-pin-drop [animation-delay:500ms]" />
          <p className="absolute inset-x-6 bottom-6 text-base text-white/90">
            Open any site, start a review from the extension, and click the element you want to talk about.
          </p>
        </PhotoCard>

        <div className="flex min-h-[24rem] flex-col justify-between rounded-3xl bg-card p-7 md:col-span-2 lg:col-span-1">
          <div className="pt-6">
            <Fan />
          </div>
          <p className="text-[1.0625rem] leading-normal text-ink">
            Websites, web apps, mobile screens, images and PDFs, all reviewed the same way in one workspace.
          </p>
        </div>
      </div>

      <dl className="stagger mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-y-10 text-center sm:grid-cols-4">
        {facts.map((f) => (
          <div key={f.label}>
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span className="tnum block text-[3rem] font-medium leading-none tracking-[-0.04em] text-ink">
                {f.value}
              </span>
              <span className="mt-3 block text-[0.9375rem] text-ink-faint">{f.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
