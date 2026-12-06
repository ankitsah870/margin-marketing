import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { notFound } from "next/navigation";
import { stageComments } from "@/components/demos/stageComments";
import { WorkMock } from "@/components/demos/WorkMock";
import { ClosingCta } from "@/components/home/ClosingCta";
import { PageHeader } from "@/components/layout/PageHeader";
import { Comment } from "@/components/pins/Comment";
import { Section } from "@/components/ui";
import { getReviewType, reviewTypes } from "@/content/reviewTypes";

type Params = { type: string };

export function generateStaticParams() {
  return reviewTypes.map((t) => ({ type: t.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const t = getReviewType((await params).type);
  if (!t) return {};
  return { title: t.title, description: t.lede };
}

export default async function ReviewTypePage({ params }: { params: Promise<Params> }) {
  const t = getReviewType((await params).type);
  if (!t) notFound();

  const others = reviewTypes.filter((o) => o.slug !== t.slug);
  const split = t.title.lastIndexOf(" ");

  return (
    <>
      <PageHeader
        lead={t.title.slice(0, split)}
        rest={t.title.slice(split + 1)}
        lede={t.lede}
        back={{ href: "/#review-types", label: "All review types" }}
      />

      <div className="grid gap-3 rounded-[28px] bg-card p-3 sm:p-5 lg:grid-cols-[1.65fr_1fr]">
        <div className="rounded-3xl bg-white p-4 sm:p-6">
          <WorkMock type={t.slug} />
        </div>
        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-6">
          <p className="text-base text-ink-soft">{t.stageCaption}</p>
          <Comment data={stageComments[t.slug]} className="bg-card! border-transparent!" />
          <p className="text-sm text-ink-faint">{t.railNote}</p>
        </div>
      </div>

      <Section labelledBy="how-title">
        <h2 id="how-title" className="text-[clamp(1.75rem,1.4rem+1.4vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
          What you can do
        </h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {t.points.map((p) => (
            <li key={p.title} className="rounded-3xl bg-card p-7">
              <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">{p.title}</h3>
              <p className="mt-2 text-base text-ink-soft">{p.body}</p>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 text-[1.25rem] font-medium tracking-[-0.02em] text-ink">
          Same workspace, other kinds of work
        </h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {others.map((o) => (
            <li key={o.slug}>
              <Link
                href={`/reviews/${o.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-5 py-2.5 text-[0.9375rem] font-medium text-ink transition-colors hover:bg-card"
              >
                {o.title}
                <ArrowUpRightIcon size={14} />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta source={`review-${t.slug}`} />
    </>
  );
}
