import { Geist } from "next/font/google";
import { RootShell, buildMetadata } from "../shell";

// "optional": fast connections still get Geist (it arrives within the block period);
// slow ones keep the metric-matched fallback instead of swapping late, which
// otherwise shifts the headline and re-registers it as the LCP.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "optional" });

export const metadata = buildMetadata("en");
export { viewport } from "../shell";

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell locale="en" fontClass={geistSans.variable}>
      {children}
    </RootShell>
  );
}
