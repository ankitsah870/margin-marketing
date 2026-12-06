import { About } from "@/components/home/About";
import { Audiences } from "@/components/home/Audiences";
import { ClosingCta } from "@/components/home/ClosingCta";
import { Extension } from "@/components/home/Extension";
import { Hero } from "@/components/home/Hero";
import { ReviewBoard } from "@/components/home/ReviewBoard";
import { ReviewTypes } from "@/components/home/ReviewTypes";
import { Story } from "@/components/home/Story";
import { WhyMargin } from "@/components/home/WhyMargin";
import { Workflow } from "@/components/home/Workflow";
import { jsonLd } from "@/lib/jsonLd";

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <About />
      <Story />
      <ReviewTypes />
      <WhyMargin />
      <ReviewBoard />
      <Workflow />
      <Audiences />
      <Extension />
      <ClosingCta />
    </>
  );
}
