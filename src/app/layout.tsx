import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NDA Quick Review - AI-powered NDA Analysis for Freelancers",
  description: "Spot hidden risks in your NDA in 10 seconds. No lawyer needed. Free trial available.",
  keywords: "NDA review, freelancer contract, legal AI, contract analysis, NDA analysis",
  openGraph: {
    title: "NDA Quick Review - AI-powered NDA Analysis for Freelancers",
    description: "Spot hidden risks in your NDA in 10 seconds. No lawyer needed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}