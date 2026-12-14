import type { Metadata } from "next";
import { getSiteSettingsStore, getCategoriesStore, getBrandsStore, getAllProjectsStore } from "@/lib/store";
import { buildSiteMetadata } from "@/lib/site-metadata";
import HomeClient from "./HomeClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = buildSiteMetadata("https://www.aarenintpro.com");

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
