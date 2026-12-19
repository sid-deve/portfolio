import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const title = "Siddhartha Kumar | Full-Stack Engineer & AI Integration";
const description =
  "Explore Siddhartha Kumar’s work in full-stack engineering, WooCommerce, and AI integration. Read project case studies, download his résumé, or get in touch.";

export const viewport: Viewport = { themeColor: "#f7f7f0" };

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title,
  description,
  authors: [{ name: "Siddhartha Kumar", url: SITE_URL }],
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", locale: "en_IN", url: "/", siteName: "Siddhartha Kumar" },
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
