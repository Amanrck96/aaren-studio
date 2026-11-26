import { Metadata } from "next";
import { getBrandFoldersStore, getCategoryFoldersStore } from "@/lib/store";
import QRCodeChimpShowroom from "@/components/QRCodeChimpShowroom";
import DownloadsClient from "./DownloadsClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "AAREN | I am where design is",
  description:
    "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
  openGraph: {
    title: "AAREN | I am where design is",
    description:
      "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
    url: "https://www.aarenintpro.com/downloads",
    siteName: "AAREN",
    images: [
      {
        url: "/icon.png",
        width: 512,
        height: 512,
        alt: "AAREN | I am where design is",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AAREN | I am where design is",
    description:
      "Bengaluru's premier material house and luxury lifestyle curator, dedicated to providing world-class interior products under one roof.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

interface PageProps {
  searchParams?: Promise<{ view?: string; tab?: string }>;
}

export default async function DownloadsPage({ searchParams }: PageProps) {
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const [brandFolders, categoryFolders] = await Promise.all([
    getBrandFoldersStore(),
    getCategoryFoldersStore(),
  ]);

  if (resolvedSearchParams?.view === "explorer" || resolvedSearchParams?.view === "table") {
    return <DownloadsClient />;
  }

  return (
    <QRCodeChimpShowroom
      mode="hub"
      brandFolders={brandFolders}
      categories={categoryFolders}
      initialTab={resolvedSearchParams?.tab === "categories" ? "categories" : "brands"}
    />
  );
}
