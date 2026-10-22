import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://freelanceros-z7hp.vercel.app";

export const metadata: Metadata = {
  title: "FreelancerOS — Automated payment follow-ups",
  description: "Stop chasing payments. FreelancerOS sends polite reminders automatically so you don't have to.",
  keywords: "freelancer, payment reminders, invoicing, automated follow-ups, payment tracking",
  metadataBase: new URL(baseUrl),
  openGraph: {
    title: "FreelancerOS — Stop chasing payments",
    description: "Automated email reminders for overdue invoices. Get paid faster with FreelancerOS.",
    url: baseUrl,
    siteName: "FreelancerOS",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FreelancerOS – Automated payment follow-ups",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreelancerOS — Stop chasing payments",
    description: "Automated email reminders for overdue invoices.",
    images: ["/twitter-image.png"],
    creator: "@FreelancerOS",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/manifest.json",
  themeColor: "#10b981",
  other: {
    "color-scheme": "light dark",
  },
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FreelancerOS",
  description: "Automated payment follow-ups for freelancers",
  url: baseUrl,
  applicationCategory: "BusinessApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "Free tier with credits, paid tiers available",
  },
  creator: {
    "@type": "Organization",
    name: "FreelancerOS",
    url: baseUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
