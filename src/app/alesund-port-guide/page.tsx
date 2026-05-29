import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "Alesund Cruise Port Guide",
  description:
    "Alesund cruise port guide for passengers: terminal locations, walking distances to Mount Aksla, tourist information, local transport, currency, weather, and return-to-ship tips.",
  path: "/alesund-port-guide",
  ogImage: siteImages.portGuide,
  ogImageAlt: imageAlts.portGuide,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const relatedLinks = [
  { label: "Shore excursions", href: "/excursions" },
  { label: "One day in Alesund", href: "/one-day-in-alesund" },
  { label: "Is Alesund worth visiting?", href: "/is-alesund-worth-visiting" },
] as const;

const faqs = [
  {
    question: "How far is the Alesund cruise port from Mount Aksla and the town centre?",
    answer:
      "Most cruise berths are 5–15 minutes on foot from Brosundet, the Art Nouveau centre, and the Byparken steps to Mount Aksla. Tourist information sits in the compact town centre.",
  },
  {
    question: "Where do cruise ships dock in Alesund?",
    answer:
      "Ships typically berth at facilities close to the city centre on Alesund's interconnected islands. Confirm your exact pier on the ship's app the night before arrival.",
  },
  {
    question: "What currency is used in Alesund?",
    answer:
      "Norwegian kroner (NOK). Cards are widely accepted, but carry some cash for small purchases and market stalls.",
  },
  {
    question: "How early should cruise passengers return to the ship in Alesund?",
    answer:
      "Plan to be back at the gangway at least 30–45 minutes before all aboard. Queues at popular viewpoints, coach returns, and security screening can eat into that buffer on peak summer days.",
  },
] as const;

export default function AlesundPortGuidePage() {
  return (
    <ContentPage
      title="Alesund Port Guide for Cruise Passengers"
      lead="Everything you need to navigate Alesund cruise port — terminal locations, walking routes, Mount Aksla access, facilities, and how to reach shore excursions without losing precious port time."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Cruise terminal locations</h2>
        <p>
          Alesund spreads across several small islands connected by bridges and
          tunnels, with cruise berths typically close to the compact city
          centre. Large ships dock at harbour facilities within walking distance
          of Brosundet, the Art Nouveau district, and excursion meeting points.
        </p>
        <p>
          Confirm your exact berth on the ship&apos;s app the night before
          arrival. Berth assignments can change when several vessels share the
          port on the same day.
        </p>
      </section>

      <section>
        <h2>Walking distances from the pier</h2>
        <ul>
          <li>
            <strong>Brosundet harbourfront:</strong> often 5–10 minutes on foot
          </li>
          <li>
            <strong>Art Nouveau town centre:</strong> typically 5–15 minutes
            from main cruise berths
          </li>
          <li>
            <strong>Byparken and Mount Aksla steps:</strong> about 10–15 minutes
            to the stairway base
          </li>
          <li>
            <strong>Tourist information:</strong> in the compact centre, walkable
            from most piers
          </li>
          <li>
            <strong>Atlantic Ocean Park (Tueneset):</strong> 3 km west — 10–15
            minutes by road, not walkable on a short port call
          </li>
        </ul>
      </section>

      <section>
        <h2>Mount Aksla access</h2>
        <p>
          The iconic viewpoint at Fjellstua sits atop Mount Aksla. You can climb
          418 steps from Byparken town park or take a taxi or tour coach to the
          summit. Many shore excursions include Aksla as part of a highlights
          tour. Allow 45–60 minutes for the step climb plus time at the viewpoint.
        </p>
      </section>

      <section>
        <h2>Tourist information and facilities</h2>
        <p>
          Visitor services, ATMs, pharmacies, and cafés cluster around the town
          centre and Brosundet. Restrooms and shelter are available in shopping
          areas and near the harbour. Most excursion operators meet guests at
          signed locations near Brosundet or cruise berths — check your voucher
          for the exact meeting point.
        </p>
      </section>

      <section>
        <h2>Local transport</h2>
        <p>
          Alesund&apos;s centre is compact and walkable. Local buses serve
          Tueneset (Atlantic Ocean Park) and outlying areas. Taxis are available
          near cruise berths on arrival days. Coach tours to Alnes Lighthouse
          and fjord-island routes depart from designated pickup points — confirm
          times on your voucher.
        </p>
      </section>

      <section>
        <h2>Currency and payments</h2>
        <p>
          Norway uses Norwegian kroner (NOK). Contactless cards are accepted
          almost everywhere, including cafés and souvenir shops. Some smaller
          stalls may prefer cash — withdraw kroner from ATMs in the town centre
          if needed.
        </p>
      </section>

      <section>
        <h2>Weather on cruise days</h2>
        <p>
          Coastal Alesund can be mild in summer but changeable year-round. Pack
          a light rain layer and windproof jacket — Mount Aksla and Alnes
          Lighthouse are exposed to Atlantic weather. Clear days reward early
          disembarkation with the best viewpoint photography.
        </p>
      </section>

      <section>
        <h2>Cruise day tips</h2>
        <ul>
          <li>Disembark as early as your cruise line allows on busy port days</li>
          <li>Pre-book popular excursions — Mount Aksla and coastal tours fill on multi-ship days</li>
          <li>Wear sturdy shoes for Aksla steps and harbour cobbles</li>
          <li>Monitor your cruise app for all-aboard updates throughout the day</li>
          <li>
            Use the{" "}
            <Link href="/#planner">Cruise Smart Planner</Link> to match activities
            to your hours ashore
          </li>
        </ul>
      </section>
    </ContentPage>
  );
}
