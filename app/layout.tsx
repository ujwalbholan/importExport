import type { Metadata } from "next";
import { Geist, Geist_Mono, Patrick_Hand_SC } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const patrickHand = Patrick_Hand_SC({
  weight: "400",
  variable: "--font-patrick",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Himalayan Trade Co.",
  description: "Canadian lentils and pulses exported to Nepal.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
