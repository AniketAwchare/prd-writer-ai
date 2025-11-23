import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PRD Writer AI - Generate Product Requirements Documents in Minutes",
  description: "AI-powered tool that helps product managers generate comprehensive PRDs in under 30 minutes. Save hours of documentation time with structured, professional output.",
  keywords: "PRD, Product Requirements Document, AI, Product Management, Documentation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
