import type { Metadata } from "next";
import { Content, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import fs from "fs"
import path from "path";



// Load SEO defaults (sync at build time)
const seoPath = path.join(process.cwd(), "content/seo.json");
const seoData = JSON.parse(fs.readFileSync(seoPath, 'utf8'))




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: seoData.home.title,
  description: seoData.home.description,
  keywords: seoData.home.keywords
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header>VTS</header>
        <main>{children}</main>
        <footer className="">© {new Date().getFullYear()}</footer>
      </body>
    </html>
  );
}
