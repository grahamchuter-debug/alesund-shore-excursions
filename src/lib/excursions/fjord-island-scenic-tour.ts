import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

export const fjordIslandScenicTourExcursion: ExcursionData = {
  slug: "fjord-island-scenic-tour",
  path: "/excursions/fjord-island-scenic-tour",
  title: "Fjord & Island Scenic Tour",
  headline: "Fjord & Island Scenic Tour from Alesund",
  lead: "Scenic coach tour through the Sunnmøre region with island communities, fjord viewpoints, and coastal landscapes. Approximate duration is five to six hours; published hours ashore do not guarantee it will fit.",
  metaTitle: "Fjord & Island Scenic Tour from Alesund",
  metaDescription:
    "Plan the Fjord and Island Scenic Tour from Alesund. Sunnmøre region scenery, island communities, fjord viewpoints, and honest return-to-ship timing notes for cruise passengers.",
  heroImage: siteImages.fjordIsland,
  heroImageAlt: imageAlts.fjordIslandCard,
  heroBadge: "Scenic Sunnmøre touring from Alesund",
  summary: {
    duration: "Approx. 5–6 hours",
    meetingPoint: "Central Alesund cruise port or designated coach pickup",
    returnReassurance:
      "Longer scenic format that needs confirmed hours ashore and a generous return buffer",
    bestFor:
      "Guests with a long, confirmed port window who want fjord and island scenery beyond the city centre",
  },
  snapshotCards: [
    { label: "Region", value: "Sunnmøre archipelago and fjords" },
    { label: "Fitness level", value: "Easy (coach-based)" },
    { label: "Port call fit", value: "Needs a long, confirmed day" },
    { label: "Highlights", value: "Fjord viewpoints, islands, coastal villages" },
  ],
  gallery: [
    { src: siteImages.fjordIsland, alt: imageAlts.fjordIsland },
    { src: siteImages.mountAksla, alt: imageAlts.mountAksla },
    { src: siteImages.alnesCoast, alt: imageAlts.alnesCoast },
    { src: siteImages.harbour, alt: imageAlts.harbour },
  ],
  highlights: [
    "Sunnmøre region fjord and island scenery",
    "Coastal communities connected by bridges and tunnels",
    "Fjord viewpoints and photo stops",
    "Commentary on local culture and maritime history",
    "Coach touring with planned return timing",
    "Best treated as one main outing, not an automatic fit for every long call",
  ],
  description: [
    "The Fjord & Island Scenic Tour opens up the Sunnmøre archipelago beyond Alesund's compact centre. A coach route crosses bridges between islands, follows fjord shorelines, and pauses at viewpoints where steep mountains meet deep water: the landscape that defines Norway's northwest coast.",
    "Stops may include fishing villages, coastal outlooks, and communities where island life continues much as it has for generations. Your guide connects the scenery to Sunnmøre's maritime economy, from fishing and aquaculture to the tourism that now shares the harbour with cruise ships.",
    "Because the tour runs about five to six hours including transfers, it needs a genuine long port window plus buffer. Published hours ashore alone do not prove the route will fit. Guests on shorter or uncertain calls should prioritise Mount Aksla, walking tours, or Alnes Lighthouse instead. Our Cruise Smart Planner helps you think in hours, not as a guarantee.",
    "On very long, confirmed port days, some guests combine an early independent harbour walk with a later scenic coach. Most still treat this as their single headline activity and leave a clear margin before all aboard.",
  ],
  included: [
    "Scenic coach tour through Sunnmøre fjords and islands",
    "Photo stops at fjord viewpoints",
    "Guide commentary throughout the route",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases at stops",
    "Optional activities unless stated by operator",
    "Travel insurance",
    "Gratuities and personal expenses",
  ],
  timingAdvice: [
    "Treat five to six hours as approximate operator duration, not proof that your ship call will fit.",
    "Confirm pickup time on disembarkation and avoid late ship clearance.",
    "Keep at least 45 minutes before all aboard for coach return to the cruise port.",
    "Bring layers: viewpoints can be windy even on mild days.",
  ],
  faqs: [
    {
      question: "How long is the Fjord and Island Scenic Tour?",
      answer:
        "Most operators run five to six hours including coach transfers and photo stops through the Sunnmøre region. That figure is approximate.",
    },
    {
      question: "Is this tour suitable for short port calls?",
      answer:
        "No. It needs a long, confirmed day ashore. Shorter or uncertain calls should choose walking tours, Mount Aksla, or Alnes Lighthouse instead.",
    },
    {
      question: "Do published ship hours guarantee this tour will fit?",
      answer:
        "No. Hours ashore do not guarantee coach operation, traffic conditions or return buffer. Confirm tickets and timing separately.",
    },
    {
      question: "What scenery will I see?",
      answer:
        "Fjord viewpoints, island communities, coastal roads, and the mountainous Sunnmøre landscape that surrounds Alesund.",
    },
    {
      question: "Is the tour coach-based?",
      answer:
        "Yes. Most of the route is by coach with stops for photos and short walks at viewpoints.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Fjord & Island Scenic Tour" },
  ],
  relatedLinks: [
    {
      label: "Highlights & Mount Aksla",
      href: "/excursions/alesund-highlights-mount-aksla",
    },
    { label: "Alnes Lighthouse", href: "/excursions/alnes-lighthouse" },
    { label: "Is Alesund worth visiting?", href: "/is-alesund-worth-visiting" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Read the fjord-island notes, then compare other Ålesund options",
  ctaText:
    "Use these notes to judge whether a longer scenic day is realistic, then compare city-time options. This site does not sell tickets.",
};
