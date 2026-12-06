import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

// Pages show the live Founding 100 count, so re-render them at most once a minute.
export const revalidate = 60;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Margin: feedback that stays with the work",
    template: "%s | Margin",
  },
  description:
    "Margin is a visual feedback and review workspace for websites, web apps, dashboards, mobile apps, images and PDFs. Pin comments to the work, keep team notes private and track every change to done.",
  // "./" resolves to each page's own path, so every page names itself as canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Margin",
    url: "./",
  },
};

export const viewport: Viewport = {
  themeColor: "#ebebee",
};

const reloadToTop = `if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  scrollTo(0, 0);
  addEventListener("load", () => scrollTo(0, 0));
}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={geist.variable}>
      <head>
        {/* A reload always starts at the top (both sites): skip the browser's scroll restoration and any #section in the URL.
            Back/forward navigation keeps its normal behaviour. */}
        <script dangerouslySetInnerHTML={{ __html: reloadToTop }} />
      </head>
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
