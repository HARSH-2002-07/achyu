import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Achyu Event Planner — weddings & gatherings, planned with care",
  description:
    "The Achyu Event Planner is a small studio for weddings, gatherings, private parties, and the events that don't quite fit a label. Unhurried, warm, and a little personal.",
  keywords: [
    "event planner",
    "boutique events",
    "wedding planner",
    "corporate events",
    "private celebrations",
    "bespoke soirées",
    "The Achyu Event Planner",
  ],
  authors: [{ name: "The Achyu Event Planner" }],
  openGraph: {
    title: "The Achyu Event Planner",
    description:
      "A small event studio for weddings and gatherings — unhurried, warm, and a little personal.",
    siteName: "The Achyu Event Planner",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Achyu Event Planner",
    description:
      "A small event studio for weddings and gatherings — unhurried, warm, and a little personal.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
