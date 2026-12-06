import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/icons";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/home/ClosingCta";
import { PageHeader } from "@/components/layout/PageHeader";
import { PinMark } from "@/components/pins/Pin";
import { PhotoCard, Section } from "@/components/ui";
import { audiences, getAudience } from "@/content/audiences";
import { photos } from "@/content/photos";
import { getReviewType } from "@/content/reviewTypes";

type Params = { audience: string };

export function generateStaticParams() {
  return audiences.map((a) => ({ audience: a.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const a = getAudience((await params).audience);
  if (!a) return {};
  return { title: a.title, description: a.lede };
}

export default async function AudiencePage({ params }: { params: Promise<Params> }) {
  const a = getAudience((await params).audience);
  if (!a) notFound();

  return (
    <>
      <PageHeader
        lead="Margin for"
        rest={a.name.toLowerCase()}
        lede={a.lede}
        back={{ href: "/#audiences-title", label: "All use cases" }}
      />

      <div className="grid gap-3 lg:grid-cols-[1.2fr_1fr]">
        <PhotoCard photo={photos[a.slug]} sizes="(min-width: 1024px) 55vw, 100vw" priority className="min-h-[22rem] lg:min-h-[28rem]" />
        <div className="flex flex-col justify-between gap-8 rounded-3xl bg-card p-7">
          <div>
            <h2 className="text-[1.375rem] font-medium tracking-[-0.02em] text-ink">Without one place for feedback</h2>
            <ul className="mt-5 space-y-2.5">
              {a.before.map((b) => (
                <li key={b} className="rounded-2xl bg-white px-4 py-3 text-base text-ink-soft">
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm text-ink-faint">What {a.name.toLowerCase()} review in Margin</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {a.reviewTypes.map((slug) => (
                <li key={slug}>
                  <Link
                    href={`/reviews/${slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-card"
                  >
                    {getReviewType(slug)!.title}
                    <ArrowUpRightIcon size={13} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Section labelledBy="with-title">
        <h2 id="with-title" className="text-[clamp(1.75rem,1.4rem+1.4vw,2.25rem)] font-medium leading-[1.1] tracking-[-0.03em] text-ink">
          With Margin
        </h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-3">
          {a.helps.map((h, i) => (
            <li key={h.title} className="flex min-h-[13rem] flex-col justify-between gap-6 rounded-3xl bg-card p-7">
              <PinMark n={i + 1} size="sm" />
              <div>
                <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-ink">{h.title}</h3>
                <p className="mt-2 text-base text-ink-soft">{h.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <ClosingCta source={`for-${a.slug}`} />
    </>
  );
}
