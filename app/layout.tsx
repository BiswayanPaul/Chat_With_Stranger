import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/common/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://your-domain.com"; // ← swap once deployed

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Anonymous Stranger Chat – Talk To Random People Online Free",
    template: "%s | Anonymous Stranger Chat",
  },

  description:
    "Chat anonymously with random strangers online. No signup, no registration. Instant matching, private conversations, free forever. The best Omegle alternative.",

  keywords: [
    "anonymous chat",
    "stranger chat",
    "random chat",
    "chat with strangers online",
    "random stranger chat",
    "omegle alternative",
    "anonymous text chat",
    "free online chat",
    "talk to strangers",
    "meet new people online",
    "no registration chat",
    "private chat",
  ],

  authors: [{ name: "Anonymous Stranger Chat" }],
  creator: "Anonymous Stranger Chat",
  publisher: "Anonymous Stranger Chat",

  // Canonical URL
  alternates: {
    canonical: BASE_URL,
  },

  // Open Graph — controls how links look when shared on Facebook, LinkedIn, etc.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Anonymous Stranger Chat",
    title: "Anonymous Stranger Chat – Talk To Random People Online Free",
    description:
      "Instantly connect with random strangers. No signup, no registration. Private, temporary, and completely free.",
    images: [
      {
        url: "/og-image.png", // 1200×630px — create this in /public
        width: 1200,
        height: 630,
        alt: "Anonymous Stranger Chat – Talk To Random People Online",
      },
    ],
  },

  // Twitter / X card
  twitter: {
    card: "summary_large_image",
    title: "Anonymous Stranger Chat – Talk To Random People Online Free",
    description:
      "Instantly connect with random strangers. No signup, no registration. Private, temporary, and completely free.",
    images: ["/og-image.png"],
  },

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
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
      </body>{" "}
    </html>
  );
}
