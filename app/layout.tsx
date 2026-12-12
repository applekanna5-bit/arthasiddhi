import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { GoogleAnalytics } from "@/components/site/GoogleAnalytics";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteNavigationControls } from "@/components/site/SiteNavigationControls";
import { websiteJsonLd } from "@/lib/content/seo";
import { siteUrl } from "@/lib/content/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "ArthaSiddhi | Indian Financial Calculators",
  description: "Indian financial calculators and short guides for loans, investments, savings, tax and retirement planning.",
  openGraph: { siteName: "ArthaSiddhi", type: "website", url: siteUrl },
  twitter: { card: "summary", title: "ArthaSiddhi | Indian Financial Calculators", description: "Indian financial calculators and short guides for loans, investments, savings, tax and retirement planning." },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#page-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-[100] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-slate-950 focus:outline-2 focus:outline-offset-2 focus:outline-teal-700">Skip to main content</a>
        <SiteHeader />
        <SiteNavigationControls />
        <div id="page-content" tabIndex={-1} className="flex flex-1 flex-col scroll-mt-36 sm:scroll-mt-24">
          {children}
        </div>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }}
        />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
