import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "TaskForge Agency | Next.js Websites, Reels & Photo Editing",
  description: "We design and build high-performance full-stack websites, edit cinematic Reels/TikTok clips, and retouch commercial photography. Fast, affordable, and done right.",
  keywords: ["Next.js web development", "video editing agency", "photo retouching", "commercial design", "landing pages", "Vercel serverless"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="bg-zinc-950 text-zinc-50 font-sans min-h-screen">
        {children}
      </body>
    </html>
  );
}

