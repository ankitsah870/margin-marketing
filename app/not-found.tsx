import { ActionLink, Heading } from "@/components/ui";
import { MainShell } from "@/components/layout/MainShell";

export default function NotFound() {
  return (
    <MainShell>
    <div className="my-10 rounded-[28px] bg-card px-5 py-20 text-center">
      <Heading as="h1" lead="Page not found." rest="It may have moved." className="mx-auto max-w-[14ch]" />
      <p className="mx-auto mt-5 max-w-[28rem] text-[1.0625rem] text-ink-soft">
        Check the address, or start again from the homepage.
      </p>
      <div className="mt-8">
        <ActionLink href="/">Go to the homepage</ActionLink>
      </div>
    </div>
    </MainShell>
  );
}
