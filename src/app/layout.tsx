import type { Metadata } from "next";
import { DM_Serif_Display, Manrope } from "next/font/google";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MotionObserver } from "@/components/site/motion-observer";
import { siteConfig } from "@/content/site";
import "./globals.css";
import "./v2-pages.css";
import "./homepage-rebuild.css";

const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl ?? "http://localhost:3000"),
  title: {
    default: "Gather | Keep good food moving",
    template: "%s | Gather",
  },
  description:
    "Gather connects surplus food with nearby organizations through volunteers ready to help.",
  openGraph: {
    type: "website",
    siteName: "Gather",
    title: "Gather | Keep good food moving",
    description:
      "Reduce food waste. Fight hunger. Make helping your community easier.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <MotionObserver />
      </body>
    </html>
  );
}
