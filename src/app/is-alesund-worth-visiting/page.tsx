import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Is Alesund Worth Visiting for Cruise Passengers?",
  description:
    "Honest guide for cruise guests: is Alesund worth visiting? Art Nouveau architecture, Mount Aksla views, fjord access, walkability, photography, and when to stay on board.",
  path: "/is-alesund-worth-visiting",
  ogImage: siteImages.worthVisiting,
  ogImageAlt: imageAlts.worthVisiting,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const relatedLinks = [
  { label: "Shore excursions", href: "/excursions" },
  { label: "Alesund port guide", href: "/alesund-port-guide" },
  { label: "One day in Alesund", href: "/one-day-in-alesund" },
] as const;

const faqs = [
  {
    question: "Is Alesund worth it for a short cruise port call?",
    answer:
      "Yes if you have at least three to four hours ashore. A walking tour or harbour stroll delivers authentic Art Nouveau culture and coastal atmosphere quickly. With six or more hours, add Mount Aksla or a coastal excursion for the full Alesund experience.",
  },
  {
    question: "Why do cruise passengers love Alesund?",
    answer:
      "Alesund combines walkable Art Nouveau streets, a dramatic Mount Aksla viewpoint, and fjord-island access in one compact port — without long transfers from the pier.",
  },
  {
    question: "Is Alesund good for photography?",
    answer:
      "Excellent. Mount Aksla offers iconic panoramas over colourful rooftops and islands. Art Nouveau facades along Brosundet and the harbour provide strong architectural compositions in any light.",
  },
  {
    question: "When is Alesund not worth leaving the ship?",
    answer:
      "If your port time is under three hours, weather is severe, or you have mobility limits without a suitable tour, staying aboard may be safer. Very tight schedules rarely fit fjord-island touring comfortably.",
  },
  {
    question: "Is Alesund crowded when cruise ships visit?",
    answer:
      "Summer can be busy when multiple large ships call the same day. Go ashore early, pre-book excursions, and use our port guide to avoid peak queues near Mount Aksla and Brosundet.",
  },
] as const;

export default function IsAlesundWorthVisitingPage() {
  return (
    <ContentPage
      title="Is Alesund Worth Visiting?"
      lead="An honest look at whether Alesund deserves your hours ashore — Art Nouveau architecture, Mount Aksla panoramas, fjord scenery, walkability, and what cruise passengers gain on different port lengths."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Short answer: yes for most cruise itineraries</h2>
        <p>
          Alesund is one of the strongest visual ports on the Norwegian coast.
          You get a genuine town — cafés, museums, harbour life — plus one of
          Norway&apos;s most photographed viewpoints and quick access to fjord
          and island scenery. For most guests, going ashore is worthwhile.
        </p>
      </section>

      <section>
        <h2>Why cruise passengers love Alesund</h2>
        <ul>
          <li>Walkable port with attractions close to the cruise berths</li>
          <li>Mount Aksla — a signature panoramic viewpoint over islands and fjords</li>
          <li>Europe&apos;s densest concentration of Art Nouveau architecture</li>
          <li>Compact town centre ideal for guided and independent exploration</li>
          <li>Fjord and island access through the Sunnmøre region on longer port days</li>
        </ul>
      </section>

      <section>
        <h2>Architecture</h2>
        <p>
          After a devastating fire in 1904, Alesund was rebuilt in Jugendstil
          (Art Nouveau) style. Ornate spires, pastel facades, and decorative
          ironwork line Brosundet and the surrounding streets — a unique urban
          landscape that rewards slow walking and photography.
        </p>
      </section>

      <section>
        <h2>Views and fjords</h2>
        <p>
          Mount Aksla delivers the headline view, but fjord-island scenic tours
          open up the Sunnmøre archipelago beyond the city. Alnes Lighthouse adds
          open Atlantic drama on moderate port days. Together they make Alesund
          more than a single-viewpoint stop.
        </p>
      </section>

      <section>
        <h2>Walkability and photography</h2>
        <p>
          Most cruise berths sit minutes from Brosundet and the town centre.
          You can cover the essential Art Nouveau streets and harbourfront on
          foot without coaches or taxis — ideal for short port calls and
          photographers who want flexibility between structured tours and
          independent shooting time.
        </p>
      </section>

      <section>
        <h2>How much port time you really need</h2>
        <ul>
          <li>
            <strong>Under 4 hours:</strong> Walking tour or self-guided Art
            Nouveau stroll — still rewarding
          </li>
          <li>
            <strong>4–6 hours:</strong> Mount Aksla highlights, Alnes Lighthouse,
            or Atlantic Ocean Park
          </li>
          <li>
            <strong>6–8 hours:</strong> Fjord & Island Scenic Tour or combined
            city and coastal touring
          </li>
          <li>
            <strong>8+ hours:</strong> Full scenic combinations across Aksla,
            harbour, and Sunnmøre landscapes
          </li>
        </ul>
      </section>

      <section>
        <h2>When staying on board makes sense</h2>
        <p>
          Extremely short port calls, severe weather, or mobility constraints
          without a suitable tour can make staying aboard the safer choice. If
          you have already visited Alesund on a previous cruise, you might
          prioritise rest — though a second visit rewards guests who missed
          Alnes or the fjord-island route the first time.
        </p>
      </section>

      <section>
        <h2>Plan your visit</h2>
        <p>
          Use our{" "}
          <Link href="/#planner">Cruise Smart Planner</Link> and{" "}
          <Link href="/one-day-in-alesund">one day in Alesund</Link> guide to
          match activities to your ship&apos;s schedule.
        </p>
      </section>
    </ContentPage>
  );
}
