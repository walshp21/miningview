import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Base Metals Price Tracker | Real-Time Market Data",
  description:
    "Track real-time base metals prices including Copper, Aluminum, Zinc, Nickel, Lead, and more. Live market data with auto-refresh every 30 seconds.",
  keywords: [
    "base metals",
    "copper price",
    "aluminum price",
    "zinc price",
    "nickel price",
    "metal prices",
    "commodities",
    "real-time",
  ],
  authors: [{ name: "Base Metals Tracker" }],
  openGraph: {
    title: "Base Metals Price Tracker | Real-Time Market Data",
    description: "Track real-time base metals prices with live market updates",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <div className="flex min-h-screen flex-col">
            <Navigation />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
