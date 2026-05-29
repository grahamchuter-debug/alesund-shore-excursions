import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { JsonLd } from "@/components/json-ld";
import { TourCard } from "@/components/tour-card";
import { alesundTourCards, alesundTourListItems } from "@/lib/alesund-tours";
import { buildPageMetadata } from "@/lib/site-metadata";
import { buildItemListSchema } from "@/lib/site-schema";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Alesund Excursions — All Shore Tours for Cruise Passengers",
  description:
    "Browse all Alesund shore excursions for cruise passengers: Mount Aksla highlights, walking tours, Alnes Lighthouse, Atlantic Ocean Park, and fjord-island scenic touring.",
  path: "/excursions",
  ogImage: siteImages.mountAksla,
  ogImageAlt: imageAlts.mountAksla,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Excursions" },
] as const;

const relatedLinks = [
  { label: "Alesund port guide", href: "/alesund-port-guide" },
  { label: "One day in Alesund", href: "/one-day-in-alesund" },
  { label: "Is Alesund worth visiting?", href: "/is-alesund-worth-visiting" },
] as const;

const faqs = [
  {
    question: "What is the best Alesund excursion for first-time cruise visitors?",
    answer:
      "The Alesund Highlights & Mount Aksla tour is the headline choice when you have four or more hours in port. For shorter calls, the Alesund Walking Tour covers Art Nouveau streets and the harbour in around 90 minutes to three hours.",
  },
  {
    question: "How do I choose between Alesund shore excursions?",
    answer:
      "Match the tour to your hours ashore: walking tours and Mount Aksla suit under-four-hour and four-to-six-hour calls; Alnes Lighthouse and Atlantic Ocean Park suit 4–6 hours; the Fjord & Island Tour needs 6–8 hours. Use the Cruise Smart Planner on the homepage to compare options.",
  },
  {
    question: "Do all Alesund excursions depart near the cruise port?",
    answer:
      "Yes. Featured tours meet in central Alesund near Brosundet, cruise berths, or designated coach pickups — typically a 5–15 minute walk from most piers.",
  },
] as const;

export default function ExcursionsIndexPage() {
  return (
    <>
      <JsonLd data={[buildItemListSchema(alesundTourListItems)]} />
      <ContentPage
        title="Alesund Excursions"
        lead="Every cruise-friendly shore excursion in Alesund — Mount Aksla viewpoints, Art Nouveau walks, coastal lighthouse tours, and fjord-island scenery — with return-to-ship timing in mind."
        heroImage={pageMeta.ogImage}
        heroImageAlt={pageMeta.ogImageAlt}
        pagePath={pageMeta.path}
        pageDescription={pageMeta.description}
        breadcrumbs={breadcrumbs}
        relatedLinks={relatedLinks}
        faqs={faqs}
        ctaTitle="Need help choosing an Alesund tour?"
        ctaText="Use the Cruise Smart Planner on the homepage to match tours to your ship's timetable."
        ctaHref="/#planner"
        ctaButtonLabel="Open Cruise Smart Planner"
        belowHero={
          <section className="border-b bg-surface-muted">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {alesundTourCards.map((tour) => (
                  <TourCard
                    key={tour.href}
                    href={tour.href}
                    image={tour.image}
                    imageAlt={tour.imageAlt}
                    title={tour.title}
                    description={tour.description}
                    accent={tour.accent}
                  />
                ))}
              </div>
            </div>
          </section>
        }
      >
        <section>
          <h2>Compare Alesund shore excursions</h2>
          <p>
            Each tour below is designed for cruise passengers calling at Alesund.
            Fjord-island scenic tours need the longest port window; walking
            tours and Mount Aksla fit shorter schedules. Alnes Lighthouse and
            Atlantic Ocean Park suit moderate port days.
          </p>
          <p>
            For port-day planning tools and tier-based recommendations, use the{" "}
            <Link href="/#planner">Cruise Smart Planner</Link> on the homepage.
          </p>
        </section>
      </ContentPage>
    </>
  );
}
