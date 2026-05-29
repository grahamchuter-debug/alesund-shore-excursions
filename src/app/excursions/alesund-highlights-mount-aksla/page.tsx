import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { alesundHighlightsMountAkslaExcursion } from "@/lib/excursions/alesund-highlights-mount-aksla";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: alesundHighlightsMountAkslaExcursion.metaTitle,
  description: alesundHighlightsMountAkslaExcursion.metaDescription,
  path: alesundHighlightsMountAkslaExcursion.path,
  ogImage: alesundHighlightsMountAkslaExcursion.heroImage,
  ogImageAlt: alesundHighlightsMountAkslaExcursion.heroImageAlt,
});

export default function AlesundHighlightsMountAkslaPage() {
  return (
    <ExcursionDetailPage excursion={alesundHighlightsMountAkslaExcursion} />
  );
}
