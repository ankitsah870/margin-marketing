import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { V2Footer } from "@/components/v2/Footer";
import { V2Nav } from "@/components/v2/Nav";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

// Design preview of the second site. Kept out of search until it replaces the main site,
// so Google never sees two copies of the same content.
export const metadata: Metadata = {
  // v2 lives on its own address; canonical URLs resolve against it.
  metadataBase: new URL("https://margin-feedback-v2.vercel.app"),
  robots: { index: false, follow: false },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`v2 ${serif.variable} min-h-dvh bg-[#fafafa] text-[#111111]`}>
      <V2Nav />
      <main id="main">{children}</main>
      <V2Footer />
    </div>
  );
}
