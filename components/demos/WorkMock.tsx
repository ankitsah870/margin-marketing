import type { ReviewTypeSlug } from "@/content/reviewTypes";
import { BrowserMock, DashboardMock, ImageMock, PdfMock, PhoneMock } from "./mocks";

export function WorkMock({ type }: { type: ReviewTypeSlug }) {
  switch (type) {
    case "websites":
      return <BrowserMock />;
    case "web-apps":
      return <DashboardMock />;
    case "mobile-apps":
      return <PhoneMock />;
    case "images":
      return <ImageMock />;
    case "pdfs":
      return <PdfMock />;
  }
}
