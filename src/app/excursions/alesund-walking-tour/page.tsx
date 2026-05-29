import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { alesundWalkingTourExcursion } from "@/lib/excursions/alesund-walking-tour";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: alesundWalkingTourExcursion.metaTitle,
  description: alesundWalkingTourExcursion.metaDescription,
  path: alesundWalkingTourExcursion.path,
  ogImage: alesundWalkingTourExcursion.heroImage,
  ogImageAlt: alesundWalkingTourExcursion.heroImageAlt,
});

export default function AlesundWalkingTourPage() {
  return <ExcursionDetailPage excursion={alesundWalkingTourExcursion} />;
}
