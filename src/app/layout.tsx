import type { Metadata, Viewport } from "next";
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
import { themeScript } from "@/lib/theme";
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

// Lets the browser paint a dark canvas before the styles arrive when the
// system prefers dark.
export const viewport: Viewport = {
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // `suppressHydrationWarning`: the script below may add `data-theme` here
    // before React takes over. It applies to this element's attributes only.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* `id="top"` is where the footer's "Back to top" leads. With an element
          of that name the browser also takes the focus off the link, so the
          next Tab starts at the top again. `suppressHydrationWarning`: some
          browser extensions (ColorZilla adds `cz-shortcut-listen`) put an
          attribute on `<body>` before React takes over, which React reports as
          a hydration mismatch in development. It applies to this element's
          own attributes only, so a real mismatch further down is still
          reported. */}
      <body
        id="top"
        className="flex min-h-full flex-col font-sans"
        suppressHydrationWarning
      >
        <SkipLink />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
