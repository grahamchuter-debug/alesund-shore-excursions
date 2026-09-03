import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

export const alesundHighlightsMountAkslaExcursion: ExcursionData = {
  slug: "alesund-highlights-mount-aksla",
  path: "/excursions/alesund-highlights-mount-aksla",
  title: "Alesund Highlights & Mount Aksla",
  headline: "Alesund Highlights & Mount Aksla Shore Excursion",
  lead: "Alesund's headline shore excursion — city highlights with Mount Aksla viewpoint, town centre, Art Nouveau district, and harbour views designed around cruise timetables.",
  metaTitle: "Alesund Highlights & Mount Aksla Shore Excursion",
  metaDescription:
    "Plan the Alesund Highlights and Mount Aksla shore excursion for cruise passengers. Viewpoint panoramas, Art Nouveau streets, harbour views, and return-to-ship friendly timing.",
  heroImage: siteImages.highlightsTour,
  heroImageAlt: imageAlts.highlightsCard,
  heroBadge: "Headline tour for Alesund cruise passengers",
  summary: {
    duration: "Approx. 3–4 hours",
    meetingPoint:
      "Central Alesund near cruise berths, Brosundet, or town centre meeting points",
    returnReassurance:
      "Timed for typical Alesund port calls with buffer before all aboard",
    bestFor:
      "First-time visitors who want the iconic Aksla panorama and Art Nouveau city in one efficient tour",
  },
  snapshotCards: [
    { label: "Walk from ship", value: "Often 5–15 minutes to town centre" },
    { label: "Fitness level", value: "Easy to moderate (Aksla steps optional)" },
    { label: "Highlights", value: "Mount Aksla, harbour, Art Nouveau centre" },
    { label: "Season", value: "Popular May–September" },
  ],
  gallery: [
    { src: siteImages.mountAksla, alt: imageAlts.mountAksla },
    { src: siteImages.harbour, alt: imageAlts.harbour },
    { src: siteImages.artNouveau, alt: imageAlts.artNouveau },
    { src: siteImages.waterfront, alt: imageAlts.waterfront },
  ],
  highlights: [
    "Mount Aksla viewpoint with panoramic city and island views",
    "Art Nouveau district rebuilt after the 1904 fire",
    "Harbour and Brosundet canal waterfront",
    "Compact town centre ideal for cruise passengers",
    "Photo stops at signature Alesund outlooks",
    "Return-to-ship friendly pacing for typical port calls",
  ],
  description: [
    "The Highlights & Mount Aksla tour is the essential introduction for cruise passengers calling at Alesund. Your guide leads you through the compact town centre where Jugendstil architecture — ornate spires, pastel facades, and decorative ironwork — defines one of Europe's most complete Art Nouveau cityscapes.",
    "The route continues to Mount Aksla, either by coach to Fjellstua or via the famous 418 steps from Byparken when time and fitness allow. From the viewpoint you look down over colourful rooftops, the Brosundet canal, outlying islands, and on clear days the Sunnmøre Alps — the postcard image that makes Alesund unforgettable.",
    "Harbour stops connect the city to its maritime identity: fishing boats, Molja lighthouse across the water, and the working waterfront that cruise ships share with local ferries. Commentary explains how Kaiser Wilhelm's rebuilding effort after the 1904 fire shaped the town you see today.",
    "Because Alesund's centre sits close to most cruise berths, you spend less time in transfers and more time on the experiences that matter. That efficiency makes this tour the anchor recommendation for six-to-eight-hour port calls and the headline choice on full-day schedules.",
  ],
  included: [
    "Guided highlights tour of central Alesund",
    "Mount Aksla viewpoint visit (transport or steps as per itinerary)",
    "Commentary on Art Nouveau architecture and local history",
    "Route paced for typical cruise port timings",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases",
    "Museum admission unless stated by operator",
    "Optional café stops at Fjellstua",
    "Gratuities and personal expenses",
  ],
  timingAdvice: [
    "Ideal when you have at least four hours ashore. With eight or more hours, pair with Alnes Lighthouse or the Fjord & Island Scenic Tour.",
    "Disembark promptly on busy turnaround days — popular departures fill when multiple ships share the port.",
    "Keep 30–45 minutes before all aboard for the walk back to your gangway.",
    "Wear sturdy shoes if your itinerary includes the Aksla steps.",
  ],
  faqs: [
    {
      question: "How long is the Alesund Highlights and Mount Aksla tour?",
      answer:
        "Most operators run three to four hours, covering the town centre, Art Nouveau streets, harbour views, and Mount Aksla with time for photos at the viewpoint.",
    },
    {
      question: "Do I have to climb the 418 steps to Mount Aksla?",
      answer:
        "Not necessarily. Many tours drive to Fjellstua at the summit. Step climbs are optional on some itineraries — check your voucher for the exact route.",
    },
    {
      question: "Is this the best tour for first-time Alesund visitors?",
      answer:
        "Yes. It combines the city's signature viewpoint with its unique architecture in one efficient outing — the top recommendation in our Cruise Smart Planner for most port lengths.",
    },
    {
      question: "How far is the meeting point from the cruise port?",
      answer:
        "Most tours meet within a 5–15 minute walk of main cruise berths in central Alesund. Confirm the exact location on your voucher the night before.",
    },
    {
      question: "Can I combine this tour with Atlantic Ocean Park?",
      answer:
        "On eight-plus-hour port days, yes — though most guests choose either city highlights or the aquarium unless they have a very long call. Use the Cruise Smart Planner to check your margin.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Highlights & Mount Aksla" },
  ],
  relatedLinks: [
    { label: "Alesund walking tour", href: "/excursions/alesund-walking-tour" },
    { label: "Alnes Lighthouse", href: "/excursions/alnes-lighthouse" },
    { label: "One day in Alesund", href: "/one-day-in-alesund" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Read the Highlights & Mount Aksla notes, then compare other options",
  ctaText:
    "Use these notes to judge fit for your hours ashore, then compare walking, Alnes and fjord-island options. This site does not sell tickets.",
};
