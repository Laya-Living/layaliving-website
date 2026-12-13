import type { Metadata, Viewport } from "next";
import { EB_Garamond, Inter, Dancing_Script } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const display = EB_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500"],
  style: ["normal", "italic"],
});
const body = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
});
const script = Dancing_Script({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-script",
  weight: ["400", "700"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f1ea",
};

export const metadata: Metadata = {
  title: "Holiday Apartment Lucerne | Ferienwohnung Luzern – Laya Living",
  description:
    "Holiday apartment (Ferienwohnung) in Kriens near Lucerne for up to 4 guests. Book direct from CHF 265 per night. Ten minutes by bus to the old town, easy connections to Pilatus, Rigi and Engelberg.",
  metadataBase: new URL("https://layaliving.ch"),
  openGraph: {
    title: "Laya Living – Holiday Apartment in Lucerne",
    description: "A thoughtfully designed holiday apartment in Kriens near Lucerne, for up to 4 guests.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${script.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased font-sans">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
