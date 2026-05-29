import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { fjordIslandScenicTourExcursion } from "@/lib/excursions/fjord-island-scenic-tour";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: fjordIslandScenicTourExcursion.metaTitle,
  description: fjordIslandScenicTourExcursion.metaDescription,
  path: fjordIslandScenicTourExcursion.path,
  ogImage: fjordIslandScenicTourExcursion.heroImage,
  ogImageAlt: fjordIslandScenicTourExcursion.heroImageAlt,
});

export default function FjordIslandScenicTourPage() {
  return <ExcursionDetailPage excursion={fjordIslandScenicTourExcursion} />;
}
