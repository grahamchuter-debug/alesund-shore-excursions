import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

export const alnesLighthouseExcursion: ExcursionData = {
  slug: "alnes-lighthouse",
  path: "/excursions/alnes-lighthouse",
  title: "Alnes Lighthouse",
  headline: "Alnes Lighthouse Shore Excursion",
  lead: "Coastal excursion to Godøya island with Atlantic Ocean scenery, historic lighthouse visit, and photography stops — a strong choice for four-to-six-hour Alesund port calls.",
  metaTitle: "Alnes Lighthouse Shore Excursion from Alesund",
  metaDescription:
    "Plan the Alnes Lighthouse shore excursion from Alesund. Atlantic coast scenery, lighthouse visit, coastal photography stops, and return-to-ship timing for cruise passengers.",
  heroImage: siteImages.alnesLighthouse,
  heroImageAlt: imageAlts.alnesLighthouse,
  heroBadge: "Atlantic coast experience from Alesund",
  summary: {
    duration: "Approx. 3–4 hours",
    meetingPoint: "Central Alesund cruise port or designated coach pickup",
    returnReassurance:
      "Coach timing aligned with typical four-to-six-hour port calls",
    bestFor:
      "Guests who want open-ocean scenery and a classic Norwegian lighthouse on a half-day outing",
  },
  snapshotCards: [
    { label: "Destination", value: "Alnes on Godøya island" },
    { label: "Fitness level", value: "Easy" },
    { label: "Port call fit", value: "Best for 4–6 hour visits" },
    { label: "Highlights", value: "Lighthouse, Atlantic views, photo stops" },
  ],
  gallery: [
    { src: siteImages.alnesLighthouse, alt: imageAlts.alnesLighthouse },
    { src: siteImages.alnesCoast, alt: imageAlts.alnesCoast },
    { src: siteImages.harbour, alt: imageAlts.harbour },
    { src: siteImages.fjordIsland, alt: imageAlts.fjordIsland },
  ],
  highlights: [
    "Historic Alnes Lighthouse dating from 1876",
    "Atlantic coast scenery and open-ocean panoramas",
    "Coastal photography stops en route to Godøya",
    "Fishing village atmosphere and local heritage",
    "Coach transfer from Alesund cruise port",
    "Strong fit for four-to-six-hour port calls",
  ],
  description: [
    "The Alnes Lighthouse excursion takes you beyond Alesund's Art Nouveau centre to the open Atlantic on Godøya island. A scenic drive crosses bridges and coastal roads before you arrive at the picturesque fishing village of Alnes, where the red-and-white lighthouse has guided mariners since 1876.",
    "At the lighthouse you can explore exhibitions on coastal culture, browse local crafts, and enjoy café refreshments with uninterrupted ocean views. Photography stops along the route capture the rugged shoreline, surf, and island landscapes that define Norway's outer coast.",
    "This outing suits cruise passengers who have already visited Alesund or who want dramatic seascapes rather than city architecture. The coach format keeps timing predictable — important when your ship offers four to six hours ashore.",
    "Pre-booking is recommended on peak summer days when multiple ships share the port and coastal tours fill quickly.",
  ],
  included: [
    "Return coach transfer from Alesund",
    "Alnes Lighthouse visit and coastal stops",
    "Commentary en route through the archipelago",
  ],
  notIncluded: [
    "Food, drinks, and café purchases at Alnes",
    "Lighthouse exhibition fees unless stated by operator",
    "Personal travel insurance",
    "Gratuities and personal expenses",
  ],
  timingAdvice: [
    "Best when you have at least four hours ashore. Avoid on under-four-hour port calls.",
    "Confirm pickup time immediately after disembarkation — coaches depart on schedule.",
    "Keep 45 minutes before all aboard for return to the cruise port.",
    "Bring a windproof layer — Alnes is exposed to Atlantic weather.",
  ],
  faqs: [
    {
      question: "How far is Alnes Lighthouse from Alesund cruise port?",
      answer:
        "Godøya island is roughly 25–30 minutes by road from central Alesund, depending on traffic and pickup point. Total tour time is typically three to four hours including transfers.",
    },
    {
      question: "Is Alnes Lighthouse suitable for short port calls?",
      answer:
        "Only if you have at least four hours ashore with confirmed return times. Under-four-hour calls should prioritise walking tours or Mount Aksla instead.",
    },
    {
      question: "What can I see at Alnes Lighthouse?",
      answer:
        "The historic lighthouse tower, coastal exhibitions, Atlantic panoramas, and a fishing village setting with café and local crafts.",
    },
    {
      question: "Is the tour good for photography?",
      answer:
        "Yes. Operators typically include coastal photography stops en route, and the lighthouse setting offers classic Norwegian seascape compositions.",
    },
    {
      question: "Can I combine Alnes with a city tour?",
      answer:
        "On eight-plus-hour port days, some guests book a morning city highlights tour and afternoon coastal outing — but verify timing carefully with your all-aboard deadline.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Alnes Lighthouse" },
  ],
  relatedLinks: [
    {
      label: "Fjord & Island Scenic Tour",
      href: "/excursions/fjord-island-scenic-tour",
    },
    {
      label: "Highlights & Mount Aksla",
      href: "/excursions/alesund-highlights-mount-aksla",
    },
    { label: "Alesund port guide", href: "/alesund-port-guide" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Read the Alnes Lighthouse notes, then compare other options",
  ctaText:
    "Use these notes to judge coastal fit for your hours ashore, then compare city and fjord-island options. This site does not sell tickets.",
};
