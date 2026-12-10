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
  title: "Achyu Group — Events, Ranthambore stays & photo shoots",
  description:
    "Achyu Group, Ranthambore Road: plan weddings, birthdays and events with Achyu Events, and book hotels, photography and wedding shoots in Ranthambore.",
  authors: [{ name: "Achyu Group" }],
  openGraph: {
    title: "Achyu Group",
    description:
      "Events planned with care, plus stays and photo shoots in Ranthambore.",
    siteName: "Achyu Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Achyu Group",
    description:
      "Events planned with care, plus stays and photo shoots in Ranthambore.",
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
