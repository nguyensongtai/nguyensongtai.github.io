import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ArrowRight } from "@/components/ui/icons";
import "./globals.css";

// The site has a root layout per language, so the 404 page brings its own document.
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"], display: "optional" });

export const metadata: Metadata = {
  title: "404 · Nguyen Song Tai",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" data-theme="dark" className={geistSans.variable}>
      <body className="min-h-dvh font-sans antialiased">
        <main id="main" className="shell flex min-h-dvh flex-col justify-center py-24">
          <p className="eyebrow text-muted">404 · route not found</p>
          <h1 className="mt-5 max-w-[18ch] text-[clamp(2.4rem,6vw,4.4rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
            Nothing is deployed at this address.
          </h1>
          <div className="mt-9">
            <ButtonLink href="/" icon={<ArrowRight />}>
              Back to the overview
            </ButtonLink>
          </div>
        </main>
      </body>
    </html>
  );
}
