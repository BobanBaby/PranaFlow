import type { Metadata } from "next";
import "./globals.css";
import { COURSE } from "@/lib/course";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pranaflow.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${COURSE.title} — 5-Day Guided Yoga (45 Mins/Day) | ${COURSE.brandName}`,
    template: `%s | ${COURSE.brandName}`,
  },
  description:
    "Beginner-friendly 5-day guided yoga, pranayama breathwork, and relaxation program (45 mins/day) for everyday stress relief. One-time ₹399 with 90-day access.",
  keywords: [
    "yoga for stress relief",
    "5 day yoga program",
    "online yoga course India",
    "guided yoga for beginners",
    "breathing exercises for stress",
    "45 minute yoga session",
    "relaxation yoga video",
    "PranaFlow yoga",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: COURSE.brandName,
    title: `${COURSE.title} | ${COURSE.brandName}`,
    description: COURSE.subtitle,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: `${COURSE.title} — ${COURSE.brandName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COURSE.title} | ${COURSE.brandName}`,
    description: COURSE.subtitle,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/logo.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">{children}</body>
    </html>
  );
}
