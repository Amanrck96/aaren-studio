import { Metadata } from "next";
import { getBrandFoldersStore, getCategoryFoldersStore } from "@/lib/store";
import QRCodeChimpShowroom from "@/components/QRCodeChimpShowroom";
import DownloadsClient from "./DownloadsClient";
import { buildSiteMetadata } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = buildSiteMetadata("https://www.aarenintpro.com/downloads");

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
      initialTab={resolvedSearchParams?.tab === "brands" ? "brands" : "categories"}
    />
  );
}
