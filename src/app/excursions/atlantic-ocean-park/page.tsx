import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { atlanticOceanParkExcursion } from "@/lib/excursions/atlantic-ocean-park";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: atlanticOceanParkExcursion.metaTitle,
  description: atlanticOceanParkExcursion.metaDescription,
  path: atlanticOceanParkExcursion.path,
  ogImage: atlanticOceanParkExcursion.heroImage,
  ogImageAlt: atlanticOceanParkExcursion.heroImageAlt,
});

export default function AtlanticOceanParkPage() {
  return <ExcursionDetailPage excursion={atlanticOceanParkExcursion} />;
}
