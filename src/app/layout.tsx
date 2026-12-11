import type { Metadata, Viewport } from "next";
import { Inter_Tight, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  variable: "--font-playfair",
});

const description =
  "Abdisamad Maalim Hussein is a full-stack TypeScript developer in Nairobi building React, Node and PostgreSQL apps, M-Pesa payments and AI-powered tools.";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Abdisamad Hussein · Full-stack TypeScript Developer",
  description,
  authors: [{ name: "Abdisamad Maalim Hussein" }],
  openGraph: {
    title: "Abdisamad Hussein · Full-stack TypeScript Developer",
    description,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Abdisamad Hussein, full-stack developer" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // dark from the first moment, before the stylesheet arrives, so it never flashes white
    <html lang="en" className={`${inter.variable} ${playfair.variable}`} style={{ backgroundColor: "#0b0b0b" }}>
      <body>{children}</body>
    </html>
  );
}
