import type { Metadata, Viewport } from "next";
import { Inter, Lora, Space_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "./providers";
import { StructuredData } from "./structured-data";
import { FontLinks } from "./font-links";
import { MixpanelScript } from "./mixpanel";
import { GoogleAnalytics } from "./google-analytics";
import "../src/index.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "From Scrum to Shape Up: The Modern Project Manager's Guide",
  description:
    "A practical guide to transitioning from Scrum to Shape Up. Real-world insights on methodology change, distributed team communication, and bug management from an 8-year PM veteran.",
  authors: [{ name: "Anna Avetisyan", url: "https://www.linkedin.com/in/annaav/" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  keywords: [
    "scrum to shape up",
    "shape up transition",
    "shape up implementation",
    "agile transformation",
    "shape up vs scrum",
    "distributed team management",
    "shape up methodology",
  ],
  alternates: {
    canonical: "https://scrumtoshapeup.com",
  },
  openGraph: {
    type: "article",
    title: "From Scrum to Shape Up: The Modern Project Manager's Guide",
    description:
      "A practical guide to transitioning from Scrum to Shape Up. Real-world insights on methodology change, distributed team communication, and bug management from an 8-year PM veteran.",
    url: "https://scrumtoshapeup.com",
    siteName: "From Scrum to Shape Up",
    locale: "en_US",
    images: [
      {
        url: "https://scrumtoshapeup.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "From Scrum to Shape Up - A practical guide for distributed teams",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "From Scrum to Shape Up: The Modern Project Manager's Guide",
    description:
      "A practical guide to transitioning from Scrum to Shape Up. Real-world insights on methodology change, distributed team communication, and bug management from an 8-year PM veteran.",
    creator: "@annaav",
    images: ["https://scrumtoshapeup.com/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "font-preconnect-google": "https://fonts.googleapis.com",
    "font-preconnect-gstatic": "https://fonts.gstatic.com",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <FontLinks />
        <GoogleAnalytics />
        <MixpanelScript />
      </head>
      <body className={`${inter.variable} ${lora.variable} ${spaceMono.variable} font-sans antialiased`}>
        <StructuredData />
        <Providers>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {children}
          </TooltipProvider>
        </Providers>
      </body>
    </html>
  );
}

