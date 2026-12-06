import type { Metadata } from "next";
import { ExtensionPopup } from "@/components/demos/ExtensionPopup";
import { ClosingCta } from "@/components/home/ClosingCta";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Chrome extension",
  description:
    "Review live websites with the Margin Chrome extension. Connect it to your account, start a review on any page and pin comments to page elements.",
};

const steps = [
  { title: "Add the extension to Chrome", body: "Founding members get the install link with their invite." },
  { title: "Connect it to your account", body: "Sign in once. The extension shows which account it’s connected to." },
  { title: "Start a review", body: "Open the site, click the Margin icon and choose Start review." },
  { title: "Pin your comments", body: "Click any element on the page to leave a numbered comment on it." },
  { title: "Resume or end the review", body: "Pause and come back later, or end the review when you’re done." },
];

export default function ChromeExtensionPage() {
  return (
    <>
      <PageHeader
        lead="Review live websites"
        rest="from your browser."
        lede="The Margin Chrome extension puts a review layer on top of any website. Pin comments to page elements and they show up in your Margin workspace."
      />

      <div className="grid gap-3 lg:grid-cols-[1fr_1.1fr]">
        <div className="grid place-items-center rounded-3xl bg-ink p-8 sm:p-12">
          <div className="w-full max-w-[20rem]">
            <p className="mb-3 text-sm text-white/60">The popup, working. Try it.</p>
            <ExtensionPopup />
          </div>
        </div>
        <ol className="grid gap-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-3xl bg-card p-5">
              <span
                aria-hidden
                className="tnum grid size-9 shrink-0 place-items-center rounded-full bg-white text-sm font-medium text-ink"
              >
                {i + 1}
              </span>
              <div>
                <h2 className="text-[1.0625rem] font-medium text-ink">{s.title}</h2>
                <p className="mt-0.5 text-base text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <ClosingCta
        source="extension"
        lead="Get the extension"
        rest="with your invite."
        body="The extension goes to the Founding 100 first. We’ll email the install link with your invite."
      />
    </>
  );
}
