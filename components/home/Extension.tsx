import Link from "next/link";
import { ExtensionPopup } from "../demos/ExtensionPopup";
import { ArrowUpRightIcon } from "../icons";
import { Heading, Section } from "../ui";

export function Extension() {
  return (
    <Section labelledBy="extension-title">
      <div className="grow-in grid items-center gap-10 rounded-[28px] bg-ink p-7 sm:p-12 md:grid-cols-[1fr_auto]">
        <div>
          <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[0.8125rem] font-medium text-white">
            Chrome extension
          </span>
          <Heading
            id="extension-title"
            tone="dark"
            lead="Review live websites"
            rest="from your browser."
            className="mt-5 max-w-[14ch]"
          />
          <p className="mt-5 max-w-[30rem] text-[1.0625rem] text-white/70">
            Connect the extension to your Margin account, open any site and start a review. Pins land on the page and in
            your workspace. Try the popup.
          </p>
          <Link
            href="/chrome-extension"
            className="mt-7 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 text-[0.9375rem] font-medium text-ink hover:bg-card"
          >
            About the extension
            <ArrowUpRightIcon size={14} />
          </Link>
        </div>
        <ExtensionPopup />
      </div>
    </Section>
  );
}
