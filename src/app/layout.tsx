import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { SkipLink } from "@/components/layout/SkipLink";
import {
  getSiteUrl,
  openGraphBase,
  siteDescription,
  siteTitle,
} from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/*
 * Page metadata (docs/DESIGN.md, task T34). `metadataBase` is set only when the
 * site's address is known (see `getSiteUrl`), and it lets the page use
 * relative addresses for its canonical link and its Open Graph address. The
 * viewport tag is added by Next.js itself (`width=device-width,
 * initial-scale=1`, with no zoom limit).
 */
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  title: siteTitle,
  description: siteDescription,
  openGraph: openGraphBase,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <SkipLink />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
