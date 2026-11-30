import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/Components/UI/Header";
import ScrollToTop from "@/Components/common/ScrollToTop";
import { navMenus } from "../data/navItems";
import Footer from "@/Components/UI/Footer";
import Strings from "@/constants/strings";
import GoogleAnalytics from "@/Components/core/GoogleAnalytics";
import BlogButton from "@/Components/UI/BlogButton";
import ErrorBoundary from "@/Components/common/ErrorBoundary";
import { Suspense } from "react";

import ChatWidget from "@/Components/UI/ChatWidget";
import KBarWrapper from "@/Components/core/KBarWrapper";

import { baseURL } from "@/utils/api";
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from "@vercel/speed-insights/next"
import VisitorTracker from "@/Components/core/VisitorTracker";
import Script from "next/script";
import CustomCursor from "@/Components/core/CustomCursor";

const baseUrl = baseURL;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const viewport = {
  themeColor: '#000000',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Papan Roy | Java Backend Developer (Spring Boot & Spring AI)",
  description:
    "Java Backend Developer specializing in Java, Spring Boot, and Spring AI — building REST APIs and AI-powered backends with LLMs.",
  authors: [{ name: "Papan Roy", url: baseUrl }],
  creator: "Papan Roy",
  publisher: "Papan Roy",
  applicationName: "Papan Roy Portfolio",
  referrer: "origin-when-cross-origin",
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
  icons: [
    {
      url: "/favicon-16x16.png",
      rel: "icon",
      sizes: "16x16",
      type: "image/png",
    },
    {
      url: "/favicon-32x32.png",
      rel: "icon",
      sizes: "32x32",
      type: "image/png",
    },
    {
      url: "/favicon.ico",
      rel: "icon",
      sizes: "any",
      type: "image/x-icon",
    },
    {
      url: "/android-chrome-192x192.png",
      rel: "apple-touch-icon",
      sizes: "192x192",
      type: "image/png",
    },
  ],
  manifest: "/manifest.json",
  keywords: [
    "Papan Roy",
    "Java Backend Developer",
    "Spring Boot Developer",
    "Java Developer",
    "Spring AI",
    "Software Engineer Bengaluru"
  ],
  openGraph: {
    title: "Papan Roy | Java Backend Developer (Spring Boot & Spring AI)",
    description:
      "Java Backend Developer specializing in Java, Spring Boot, and Spring AI — building REST APIs and AI-powered backends with LLMs.",
    url: baseUrl,
    siteName: "Papan Roy Portfolio",
    images: [
      {
        // Generated 1200×630 social card (src/app/og/route.tsx)
        url: `${baseUrl}/og`,
        alt: "Papan Roy - Java Backend Developer Portfolio",
        width: 1200,
        height: 630,
        type: "image/png",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Papan Roy | Java Backend Developer (Spring Boot & Spring AI)",
    description:
      "Java Backend Developer specializing in Java, Spring Boot, and Spring AI — building REST APIs and AI-powered backends with LLMs.",
    images: [`${baseUrl}/og`],
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Papan Roy",
    "geo.region": "IN-KA",
    "geo.placename": "Bengaluru, Karnataka, India",
    "geo.position": "12.9716; 77.5946",
    "ICBM": "12.9716, 77.5946",
  },
  // No canonical here: it would be inherited by every page that doesn't set its own.
  alternates: {
    types: {
      "application/rss+xml": `${baseUrl}/rss.xml`,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: browser extensions (e.g. password managers, dark-mode) can inject
    // attributes onto <html> and <body>, causing false hydration mismatches. This suppresses those.
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <head>

        <link rel="preconnect" href="https://cdn.sanity.io" />

        <link rel="me" href="https://www.wikidata.org/wiki/Q137171536" />
        <link rel="me" href={Strings.githubLink} />
        <link rel="me" href={Strings.linkedInLink} />
        <link rel="alternate" type="application/rss+xml" title="Papan Roy Blog RSS Feed" href={`${baseUrl}/rss.xml`} />

      </head>
      <body className="flex flex-col min-h-screen antialiased" suppressHydrationWarning>
        <KBarWrapper>
          <CustomCursor />
          <VisitorTracker />
          {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
            <Script
              src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
              strategy="lazyOnload"
            />
          )}
          {process.env.NEXT_PUBLIC_NAVIGATIONPULSE_PID && (
            <Script
              src="https://app.navigationpulse.com/navigationpulse.min.js"
              data-pid={process.env.NEXT_PUBLIC_NAVIGATIONPULSE_PID}
              data-console="true"
              strategy="afterInteractive"
            />
          )}
          <Header className="app_nav" navItems={navMenus} />
          <main id="main-content" className="flex-grow">{children}</main>
          <Analytics />
          <SpeedInsights />
          <Footer />
          <ScrollToTop />
          <ErrorBoundary>
            <Suspense fallback={null}>
              <GoogleAnalytics />
            </Suspense>
            <BlogButton />
            <ChatWidget />
          </ErrorBoundary>
        </KBarWrapper>
      </body>
    </html>
  );
}
