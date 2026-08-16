import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import LocaleProvider from "@/i18n/LocaleProvider";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TUTTI — AI Automation & Web Design Studio",
  description:
    "TUTTI is a compact senior studio pairing AI automation with editorial-grade web design. Structure over decoration.",
  keywords: [
    "AI automation",
    "web design",
    "studio",
    "workflow optimization",
    "custom integration",
  ],
  openGraph: {
    title: "TUTTI — AI Automation & Web Design Studio",
    description: "Your work, on autopilot.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#292929",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <LocaleProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
