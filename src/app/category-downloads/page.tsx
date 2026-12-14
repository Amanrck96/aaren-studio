import { Metadata } from "next";
import { getCategoryFoldersStore } from "@/lib/store";
import CategoryShowroom from "@/components/CategoryShowroom";
import { buildSiteMetadata } from "@/lib/site-metadata";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = buildSiteMetadata("https://www.aarenintpro.com/category-downloads");

export default async function CategoryDownloadsHubPage() {
  const categoryFolders = await getCategoryFoldersStore();

  return (
    <CategoryShowroom
      mode="hub"
      categoryFolders={categoryFolders}
    />
  );
}
