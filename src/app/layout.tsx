import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import localFont from "next/font/local";

const jost = localFont({
  src: "./fonts/Jost-VariableFont_wght.ttf",
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AAREN | I am where design is",
  description: "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.aarenintpro.com"),
  openGraph: {
    title: "AAREN | I am where design is",
    description: "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.aarenintpro.com",
    siteName: "AAREN",
    type: "website",
    images: [
      {
        url: "https://www.aarenintpro.com/icon.png",
        secureUrl: "https://www.aarenintpro.com/icon.png",
        width: 512,
        height: 512,
        type: "image/png",
        alt: "AAREN | I am where design is",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AAREN | I am where design is",
    description: "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
    images: ["https://www.aarenintpro.com/icon.png"],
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
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
  },
};

import { getSiteSettingsStore } from "@/lib/store";

import CustomCursor from "@/components/CustomCursor";
import FirebaseAuthSync from "@/components/FirebaseAuthSync";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let settings = null;
  try {
    settings = await getSiteSettingsStore();
  } catch (e) {}

  const bg = settings?.websiteBgColor || "#E6E2D8";
  const heading = settings?.headingColor || "#81663F";
  const text = settings?.textColor || "#1E1E1E";
  const accent = settings?.accentColor || "#81663F";

  return (
    <html lang="en" className={jost.variable} suppressHydrationWarning>
      <head suppressHydrationWarning>
        {/* Google Analytics (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-TYW0VM6JQ4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-TYW0VM6JQ4');
          `}
        </Script>
        <style
          id="aaren-dynamic-theme"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --color-bg: ${bg};
                --color-heading: ${heading};
                --color-text: ${text};
                --color-aaren-gold: ${accent};
                --color-aaren-sand: ${bg};
              }
              body {
                background-color: ${bg};
                color: ${text};
              }
              h1, h2, h3, .main-heading {
                color: ${heading};
              }
            `,
          }}
        />
      </head>
      <body className={jost.className} suppressHydrationWarning>
        <SmoothScroll>
          <FirebaseAuthSync />
          <CustomCursor />
          <Header />
          <main>{children}</main>
          <Footer initialSettings={settings} />
        </SmoothScroll>
      </body>
    </html>
  );
}
