import type { Metadata } from "next";
import { getSiteSettingsStore, getCategoriesStore, getBrandsStore, getAllProjectsStore } from "@/lib/store";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "AAREN | I am where design is",
  description: "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
  metadataBase: new URL("https://www.aarenintpro.com"),
  openGraph: {
    title: "AAREN | I am where design is",
    description: "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
    url: "https://www.aarenintpro.com",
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
  },
};

export default async function Page() {
  const [siteSettings, categories, brands, projects] = await Promise.all([
    getSiteSettingsStore().catch(() => null),
    getCategoriesStore().catch(() => []),
    getBrandsStore().catch(() => []),
    getAllProjectsStore().catch(() => []),
  ]);

  return (
    <HomeClient
      initialSettings={siteSettings}
      initialCategories={categories}
      initialBrands={brands}
      initialProjects={projects}
    />
  );
}
