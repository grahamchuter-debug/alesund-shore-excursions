import type { Metadata } from "next";

import { ExcursionDetailPage } from "@/components/excursion-detail-page";
import { alnesLighthouseExcursion } from "@/lib/excursions/alnes-lighthouse";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: alnesLighthouseExcursion.metaTitle,
  description: alnesLighthouseExcursion.metaDescription,
  path: alnesLighthouseExcursion.path,
  ogImage: alnesLighthouseExcursion.heroImage,
  ogImageAlt: alnesLighthouseExcursion.heroImageAlt,
});

export default function AlnesLighthousePage() {
  return <ExcursionDetailPage excursion={alnesLighthouseExcursion} />;
}
