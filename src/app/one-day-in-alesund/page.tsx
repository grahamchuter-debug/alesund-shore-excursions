import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { buildPageMetadata } from "@/lib/site-metadata";
import { imageAlts, siteImages } from "@/lib/site-images";

const pageMeta = {
  title: "One Day in Alesund for Cruise Passengers",
  description:
    "Sample one-day Alesund itinerary for cruise guests with realistic timing for Mount Aksla, Art Nouveau walks, harbour lunch, Alnes Lighthouse or Atlantic Ocean Park, and buffer to return to ship on time.",
  path: "/one-day-in-alesund",
  ogImage: siteImages.artNouveau,
  ogImageAlt: imageAlts.artNouveau,
} as const;

export const metadata: Metadata = buildPageMetadata(pageMeta);

const relatedLinks = [
  { label: "Shore excursions", href: "/excursions" },
  { label: "Alesund port guide", href: "/alesund-port-guide" },
  { label: "Is Alesund worth visiting?", href: "/is-alesund-worth-visiting" },
] as const;

const faqs = [
  {
    question: "What can cruise passengers do in Alesund with only four hours ashore?",
    answer:
      "Focus on the Alesund walking tour or a self-guided loop through the Art Nouveau centre and harbour. Add Mount Aksla only if your schedule allows 45–60 minutes plus return buffer.",
  },
  {
    question: "Can I combine Mount Aksla and Atlantic Ocean Park in one Alesund day?",
    answer:
      "Yes if your ship stays at least six to eight hours. Many guests visit Aksla in the morning, lunch in the harbour area, then transfer to Atlantic Ocean Park or Alnes Lighthouse in the afternoon.",
  },
  {
    question: "Should I book tickets before my cruise arrives in Alesund?",
    answer:
      "Pre-booking is strongly recommended on peak summer days. Popular highlights and coastal tours sell out when several ships share the port.",
  },
  {
    question: "How much buffer time should I leave before all aboard?",
    answer:
      "Aim to be at the gangway 30–45 minutes before the published all-aboard time. Coach returns and harbour queues can compress that window quickly in Alesund.",
  },
] as const;

export default function OneDayInAlesundPage() {
  return (
    <ContentPage
      title="One Day in Alesund"
      lead="A practical cruise-day plan for Alesund that combines Mount Aksla viewpoints, Art Nouveau culture, harbour lunch, and optional coastal attractions with realistic timing so you can return to your ship on time."
      heroImage={pageMeta.ogImage}
      heroImageAlt={pageMeta.ogImageAlt}
      pagePath={pageMeta.path}
      pageDescription={pageMeta.description}
      relatedLinks={relatedLinks}
      faqs={faqs}
    >
      <section>
        <h2>Start with your ship&apos;s Alesund schedule</h2>
        <p>
          Every good Alesund day begins with your cruise line&apos;s arrival,
          departure, and all-aboard times. Subtract at least 45 minutes from your
          last possible departure to set a hard deadline for being back at the
          gangway. Confirm times on your ship&apos;s app the morning you arrive.
        </p>
      </section>

      <section>
        <h2>Morning: Mount Aksla and town centre</h2>
        <p>
          Disembark as early as you are cleared ashore and head to your excursion
          meeting point or the Byparken steps toward Mount Aksla. The{" "}
          <Link href="/excursions/alesund-highlights-mount-aksla">
            Highlights & Mount Aksla tour
          </Link>{" "}
          covers the viewpoint and Art Nouveau centre efficiently. On shorter
          port calls, choose the{" "}
          <Link href="/excursions/alesund-walking-tour">walking tour</Link>{" "}
          instead.
        </p>
      </section>

      <section>
        <h2>Lunch: harbour area</h2>
        <p>
          Brosundet and the surrounding harbourfront offer cafés, seafood, and
          canal-side seating with views of Molja lighthouse. Lunch here keeps you
          central for afternoon activities and a straightforward walk back to
          the cruise port.
        </p>
      </section>

      <section>
        <h2>Afternoon: Art Nouveau district, aquarium, or lighthouse</h2>
        <p>
          With four to six hours total ashore, add independent time in the Art
          Nouveau streets or book the{" "}
          <Link href="/excursions/atlantic-ocean-park">
            Atlantic Ocean Park Experience
          </Link>{" "}
          or{" "}
          <Link href="/excursions/alnes-lighthouse">
            Alnes Lighthouse Shore Excursion
          </Link>
          . With six to eight hours, the{" "}
          <Link href="/excursions/fjord-island-scenic-tour">
            Fjord & Island Scenic Tour
          </Link>{" "}
          makes a strong headline afternoon activity.
        </p>
      </section>

      <section>
        <h2>Return to ship</h2>
        <p>
          Keep the final 45 minutes free for the walk or coach return to your
          gangway. Alesund&apos;s compact centre makes last-minute souvenir stops
          tempting — set a phone alarm for your personal return-to-port deadline.
        </p>
      </section>

      <section>
        <h2>Sample itinerary: under 4 hours in port</h2>
        <p>
          Prioritise the{" "}
          <Link href="/excursions/alesund-walking-tour">walking tour</Link> or
          independent exploration of the Art Nouveau centre. Climb partway toward
          Mount Aksla only if time and fitness allow with return buffer intact.
        </p>
      </section>

      <section>
        <h2>Sample itinerary: 8+ hours in port</h2>
        <p>
          Combine the{" "}
          <Link href="/excursions/alesund-highlights-mount-aksla">
            Highlights & Mount Aksla tour
          </Link>{" "}
          with harbour lunch, then an afternoon{" "}
          <Link href="/excursions/alnes-lighthouse">Alnes Lighthouse</Link> or{" "}
          <Link href="/excursions/fjord-island-scenic-tour">
            Fjord & Island Scenic Tour
          </Link>
          . Long port days reward early starts and pre-booked tickets.
        </p>
      </section>
    </ContentPage>
  );
}
