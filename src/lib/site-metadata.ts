import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.aarenintpro.com";
export const SITE_NAME = "AAREN INTPRO";
export const SITE_TITLE = "AAREN INTPRO | I am where design is.";
export const SITE_DESCRIPTION =
  "Your destination for thoughtfully curated architectural materials, premium surfaces, furniture and interior solutions. Curated for architects, interior designers and design enthusiasts. Explore our collection";

/**
 * Builds consistent SEO, OpenGraph, and Twitter metadata for public entry pages.
 */
export function buildSiteMetadata(url: string, extra?: Partial<Metadata>): Metadata {
  return {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    metadataBase: new URL(SITE_URL),
    openGraph: {
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: "https://www.aarenintpro.com/icon.png",
          secureUrl: "https://www.aarenintpro.com/icon.png",
          width: 512,
          height: 512,
          type: "image/png",
          alt: SITE_TITLE,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: SITE_TITLE,
      description: SITE_DESCRIPTION,
      images: ["https://www.aarenintpro.com/icon.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
    ...extra,
  };
}
