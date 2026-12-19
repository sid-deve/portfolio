import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const title = "Siddhartha Kumar Yadav | Software Engineer & AI Integration";
const description =
  "Explore Siddhartha Kumar Yadav’s work in software engineering, WooCommerce, and AI integration. Read project case studies, download his résumé, or get in touch.";

export const viewport: Viewport = { themeColor: "#f7f7f0" };

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title,
  description,
  authors: [{ name: "Siddhartha Kumar Yadav", url: SITE_URL }],
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "en_IN", url: "/", siteName: "Sid" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <ThemeProvider>
          <a
            href="#home"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-zinc-900"
          >
            Skip to content
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
