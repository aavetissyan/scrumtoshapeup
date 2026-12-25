import type { Metadata, Viewport } from "next";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Providers } from "./providers";
import { FontLinks } from "./font-links";
import { MixpanelScript } from "./mixpanel";
import { GoogleAnalytics } from "./google-analytics";
import { buildOverviewMetadata } from "@/lib/seo";
import "../src/index.css";

export const metadata: Metadata = {
  ...buildOverviewMetadata(),
  verification: {
    google: "HsLDvCoGLD7tJqrq3K9CrwoRCZoB6i11T9-1EglpYz0",
    other: {
      "msvalidate.01": "3B6E72BDA8376CCBFCA34B4CED1FC405",
    },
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
      <body className="font-body antialiased">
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
