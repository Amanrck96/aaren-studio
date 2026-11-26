import { Metadata } from "next";
import { getCategoryFoldersStore } from "@/lib/store";
import CategoryShowroom from "@/components/CategoryShowroom";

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
    url: "https://www.aarenintpro.com/category-downloads",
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

export default async function CategoryDownloadsHubPage() {
  const categoryFolders = await getCategoryFoldersStore();

  return (
    <CategoryShowroom
      mode="hub"
      categoryFolders={categoryFolders}
    />
  );
}
