import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harshrajminj.dev"),

  title: {
    default: "Harsh Raj Minj",
    template: "%s | Harsh Raj Minj",
  },

  description:
    "Computer Science student at BIT Mesra. Full-stack developer focused on Next.js, TypeScript, Go, PostgreSQL, DevOps, competitive programming, and open source.",

  keywords: [
    "Harsh Raj Minj",
    "harshrajminj.dev",
    "BIT Mesra",
    "Computer Science",
    "Full Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Golang",
    "PostgreSQL",
    "DevOps",
    "Open Source",
    "Competitive Programming",
    "Codeforces",
    "Portfolio",
  ],

  authors: [
    {
      name: "Harsh Raj Minj",
      url: "https://harshrajminj.dev",
    },
  ],

  creator: "Harsh Raj Minj",
  publisher: "Harsh Raj Minj",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    url: "https://harshrajminj.dev",
    title: "Harsh Raj Minj",
    description:
      "CS student, full-stack developer, open source enthusiast and competitive programmer.",
    siteName: "Harsh Raj Minj",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Harsh Raj Minj",
    description:
      "CS student, full-stack developer, open source enthusiast and competitive programmer.",
  },

  alternates: {
    canonical: "https://harshrajminj.dev",
  },

  category: "technology",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-[var(--foreground)]">
         <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}