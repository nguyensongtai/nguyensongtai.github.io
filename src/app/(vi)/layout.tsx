import { Geist } from "next/font/google";
import { RootShell, buildMetadata } from "../shell";

// Same face as the English site, with the Vietnamese subset.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin", "vietnamese"], display: "optional", preload: false });

export const metadata = buildMetadata("vi");
export { viewport } from "../shell";

export default function VietnameseLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell locale="vi" fontClass={geistSans.variable}>
      {children}
    </RootShell>
  );
}
