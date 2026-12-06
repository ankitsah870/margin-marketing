import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronLeftIcon } from "../icons";
import { Heading } from "../ui";

export function PageHeader({
  lead,
  rest,
  lede,
  back,
  aside,
}: {
  lead: string;
  rest?: string;
  lede: string;
  back?: { href: string; label: string };
  aside?: ReactNode;
}) {
  return (
    <header className="grid gap-8 pb-10 pt-10 sm:pt-16 lg:grid-cols-[1.5fr_1fr] lg:items-end">
      <div>
        {back && (
          <Link
            href={back.href}
            className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline"
          >
            <ChevronLeftIcon size={13} />
            {back.label}
          </Link>
        )}
        <Heading as="h1" id="page-title" lead={lead} rest={rest} className="mt-5 max-w-[14ch]" />
      </div>
      <div className="lg:justify-self-end">
        <p className="max-w-[28rem] text-[1.0625rem] text-ink-soft">{lede}</p>
        {aside && <div className="mt-6">{aside}</div>}
      </div>
    </header>
  );
}
