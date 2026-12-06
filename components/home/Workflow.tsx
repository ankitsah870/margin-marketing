import { workflow, type WorkflowStep } from "@/content/workflow";
import { LockIcon } from "../icons";
import { PinMark } from "../pins/Pin";
import { StatusChip } from "../pins/StatusChip";
import { Heading, Pill, Section } from "../ui";

/** A white row on a grey card, the same as "Activity history" in WhyMargin. */
const row = "flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-sm";

/** What the same comment looks like after each step. */
function Visual({ state }: { state: WorkflowStep["state"] }) {
  switch (state) {
    case "project":
      return (
        <div className="space-y-2">
          <div className={`${row} justify-between`}>
            <span className="font-medium text-ink">Northwind site</span>
            <span className="text-ink-faint">New project</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Website", "Mobile app", "PDF"].map((t) => (
              <span key={t} className="rounded-md bg-white px-2 py-0.5 text-xs text-ink-soft">
                {t}
              </span>
            ))}
          </div>
        </div>
      );
    case "review":
      return (
        <div className={row}>
          <span className="min-w-0 flex-1 truncate text-ink-faint">northwind-studio.com/pricing</span>
          <span className="shrink-0 rounded-md bg-pin-soft px-2 py-0.5 text-xs font-medium text-pin-deep">Reviewing</span>
        </div>
      );
    case "pinned":
      return (
        <div className="rounded-2xl bg-white p-4">
          <span className="relative inline-block rounded-xl border-2 border-dashed border-pin px-4 py-2">
            <span className="block text-xs text-ink-faint">Growth</span>
            <span className="text-lg font-semibold tracking-[-0.02em] text-ink">$2,400</span>
            <PinMark n={5} size="sm" className="absolute -right-3 -top-3" />
          </span>
          <p className="mt-3 text-sm text-ink">“Make the Growth plan the one that stands out.”</p>
        </div>
      );
    case "replies":
      return (
        <div className="space-y-1.5">
          <p className={`${row} !py-2`}>
            <span className="font-medium text-ink">Sam</span>
            <span className="truncate text-ink-soft">New version today.</span>
          </p>
          <p className="flex items-center gap-2 rounded-xl bg-note-soft px-3.5 py-2 text-sm text-ink">
            <LockIcon size={13} className="shrink-0" /> Team-only note
          </p>
        </div>
      );
    case "progress":
      return (
        <div className={`${row} justify-between`}>
          <span className="flex items-center gap-2.5 text-ink">
            <PinMark n={5} size="sm" /> Growth plan
          </span>
          <StatusChip status="In progress" />
        </div>
      );
    case "done":
      return (
        <div className="flex items-center justify-between gap-2.5 rounded-xl bg-white/[0.07] px-3.5 py-2.5 text-sm">
          <span className="flex items-center gap-2.5 text-white/85">
            <PinMark n={5} tone="done" size="sm" /> Growth plan
          </span>
          <StatusChip status="Done" />
        </div>
      );
    default:
      return null;
  }
}

/** The six steps as the site's bento cards; the last one is dark, like "With Margin" in the Friday story. */
export function Workflow() {
  return (
    <Section labelledBy="workflow-title">
      <Pill>How it works</Pill>
      <div className="mt-5 grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Heading id="workflow-title" lead="How a review runs," rest="start to finish." className="max-w-[14ch]" />
        <p className="max-w-[24rem] text-[1.0625rem] text-ink-soft lg:justify-self-end">
          Follow one comment from the moment a project is created to the moment the change is done.
        </p>
      </div>

      {/* Compact bento: two fixed rows on large screens so the whole flow fits in one view.
          "Add comments" is the tall card, "Manage feedback" the wide one. */}
      <ol className="stagger mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[16.5rem]">
        {workflow.map((step, i) => {
          const last = i === workflow.length - 1;
          const tall = step.state === "pinned";
          const wide = step.state === "progress";
          return (
            <li
              key={step.title}
              className={[
                "flex min-h-[15rem] flex-col justify-between gap-4 rounded-3xl p-6 lg:min-h-0",
                last ? "bg-ink" : "bg-card",
                tall ? "lg:row-span-2" : "",
                wide ? "lg:col-span-2 lg:grid lg:grid-cols-2 lg:content-between lg:gap-x-8" : "",
              ].join(" ")}
            >
              <div>
                <span className={`tnum text-sm font-medium ${last ? "text-white/55" : "text-ink-faint"}`}>Step {i + 1}</span>
                <h3
                  className={`mt-1.5 font-medium tracking-[-0.02em] ${tall ? "text-[1.75rem]" : "text-[1.25rem]"} ${last ? "text-white" : "text-ink"}`}
                >
                  {step.title}
                </h3>
              </div>
              <div aria-hidden className={wide ? "lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center" : ""}>
                <Visual state={step.state} />
              </div>
              <p className={`text-[0.9375rem] leading-snug ${last ? "text-white/70" : "text-ink-soft"}`}>{step.body}</p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
