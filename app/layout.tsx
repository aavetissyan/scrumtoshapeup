import type { Metadata, Viewport } from "next";
import { Inter, Lora, Space_Mono } from "next/font/google";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "./providers";
import { StructuredData } from "./structured-data";
import { FontLinks } from "./font-links";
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
  title: "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
  description:
    "Battle-tested insights for distributed teams transitioning from Scrum to Shape Up. Learn communication principles, bug management, and effective retrospectives from a PM who made the transition work.",
  authors: [{ name: "Anna Avetisyan", url: "https://www.linkedin.com/in/annaav/" }],
  keywords: [
    "Shape Up",
    "Scrum",
    "Agile",
    "Project Management",
    "Distributed Teams",
    "Remote Work",
    "Product Development",
    "Methodology Transition",
    "Team Communication",
    "Bug Management",
    "Retrospectives",
  ],
  openGraph: {
    type: "article",
    title: "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
    description:
      "Battle-tested insights for distributed teams transitioning from Scrum to Shape Up. Learn communication principles, bug management, and effective retrospectives from a PM who made the transition work.",
    url: "https://scrum-to-shapeup.lovable.app",
    siteName: "From Scrum to Shape Up",
    locale: "en_US",
    authors: ["Anna Avetisyan"],
    publishedTime: "2024-01-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Project Management",
    tags: ["Shape Up", "Scrum", "Agile"],
  },
  twitter: {
    card: "summary_large_image",
    title: "From Scrum to Shape Up: Real-World Insights for Distributed Teams",
    description:
      "Battle-tested insights for distributed teams transitioning from Scrum to Shape Up. Learn communication principles, bug management, and effective retrospectives from a PM who made the transition work.",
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

