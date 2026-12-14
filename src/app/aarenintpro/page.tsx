import { Metadata } from "next";
import { getBrandFoldersStore, getCategoryFoldersStore } from "@/lib/store";
import QRCodeChimpShowroom from "@/components/QRCodeChimpShowroom";
import { buildSiteMetadata } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = buildSiteMetadata("https://www.aarenintpro.com/aarenintpro");

export default async function AarenIntproPage() {
  const [brandFolders, categories] = await Promise.all([
    getBrandFoldersStore(),
    getCategoryFoldersStore(),
  ]);

  return (
    <QRCodeChimpShowroom
      mode="hub"
      brandFolders={brandFolders}
      categories={categories}
    />
  );
}
