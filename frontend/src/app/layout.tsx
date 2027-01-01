import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const display = localFont({
  src: [
    {
      path: "../../public/fonts/CormorantGaramond.woff2",
      weight: "300 700",
      style: "normal",
    },
    {
      path: "../../public/fonts/CormorantGaramond-Italic.woff2",
      weight: "300 700",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
});

const dmSans = localFont({
  src: "../../public/fonts/DM-Sans.woff2",
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CHARIS — The Art of Giving",
  description:
    "CHARIS is an AI gifting concierge that listens before it suggests, turning a short conversation into a considered luxury gift.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}