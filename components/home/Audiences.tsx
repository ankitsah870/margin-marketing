import Link from "next/link";
import { audiences } from "@/content/audiences";
import { photos } from "@/content/photos";
import { ArrowUpRightIcon } from "../icons";
import { ActionLink, PhotoCard, Pill, Section } from "../ui";

export function Audiences() {
  return (
    <Section labelledBy="audiences-title">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <Pill>Use cases</Pill>
            <h2
              id="audiences-title"
              className="mt-5 text-[clamp(1.75rem,1.5rem+1vw,2.125rem)] font-medium leading-[1.15] tracking-[-0.03em] text-ink"
            >
              For people who share work and need answers on it.
            </h2>
          </div>
          <div>
            <ActionLink href="/waitlist">Get early access</ActionLink>
          </div>
        </div>

        <ul className="stagger grid gap-3 sm:grid-cols-2">
          {audiences.map((a) => (
            <li key={a.slug}>
              <Link href={`/for/${a.slug}`} className="group block rounded-3xl">
                <PhotoCard
                  photo={photos[a.slug]}
                  sizes="(min-width: 1024px) 28vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/3.4]"
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />
                  <span className="absolute left-4 top-4 rounded-md bg-black/40 px-2 py-0.5 text-sm font-medium text-white backdrop-blur-md">
                    {a.name}
                  </span>
                  <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                    <p className="text-[1.0625rem] leading-normal text-white">{a.summary}</p>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform group-hover:rotate-45">
                      <ArrowUpRightIcon size={15} />
                    </span>
                  </div>
                </PhotoCard>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
