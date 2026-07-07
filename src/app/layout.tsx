import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GETLead | Exclusive Premium Membership",
  description: "Unlock exclusive access to resources, curated guides, daily insights, and a premium community. Join today for just ₹39.",
  keywords: ["membership", "premium club", "exclusive resources", "curated insights", "micro-membership", "₹39 club"],
  openGraph: {
    title: "GETLead | Premium Membership",
    description: "Unlock exclusive access to premium community, templates, and daily insights for just ₹39.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "GETLead | Premium Membership",
    description: "Unlock exclusive access for just ₹39.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-neutral-950 text-neutral-100 min-h-screen selection:bg-indigo-500 selection:text-white overflow-x-hidden`}
      >
        {children}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
