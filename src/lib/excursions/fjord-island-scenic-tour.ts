import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

export const fjordIslandScenicTourExcursion: ExcursionData = {
  slug: "fjord-island-scenic-tour",
  path: "/excursions/fjord-island-scenic-tour",
  title: "Fjord & Island Scenic Tour",
  headline: "Fjord & Island Scenic Tour from Alesund",
  lead: "Scenic coach tour through the Sunnmøre region with island communities, fjord viewpoints, and coastal landscapes — designed for six-to-eight-hour Alesund port calls.",
  metaTitle: "Fjord & Island Scenic Tour from Alesund",
  metaDescription:
    "Book the Fjord and Island Scenic Tour from Alesund. Sunnmøre region scenery, island communities, fjord viewpoints, and return-to-ship timing for cruise passengers.",
  heroImage: siteImages.fjordIsland,
  heroImageAlt: imageAlts.fjordIslandCard,
  heroBadge: "Scenic Sunnmøre touring from Alesund",
  summary: {
    duration: "Approx. 5–6 hours",
    meetingPoint: "Central Alesund cruise port or designated coach pickup",
    returnReassurance:
      "Full-day scenic format with return buffer for six-to-eight-hour port calls",
    bestFor:
      "Guests with six or more hours ashore who want fjord and island scenery beyond the city centre",
  },
  snapshotCards: [
    { label: "Region", value: "Sunnmøre archipelago and fjords" },
    { label: "Fitness level", value: "Easy (coach-based)" },
    { label: "Port call fit", value: "Best for 6–8 hour visits" },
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
    "Coach touring with predictable return timing",
    "Strong fit for six-to-eight-hour port calls",
  ],
  description: [
    "The Fjord & Island Scenic Tour opens up the Sunnmøre archipelago beyond Alesund's compact centre. A coach route crosses bridges between islands, follows fjord shorelines, and pauses at viewpoints where steep mountains meet deep water — the landscape that defines Norway's northwest coast.",
    "Stops may include fishing villages, coastal outlooks, and communities where island life continues much as it has for generations. Your guide connects the scenery to Sunnmøre's maritime economy, from fishing and aquaculture to the tourism that now shares the harbour with cruise ships.",
    "Because the tour runs five to six hours including transfers, it needs a genuine six-to-eight-hour port window. Guests on shorter calls should prioritise Mount Aksla, walking tours, or Alnes Lighthouse instead — our Cruise Smart Planner flags the right tier automatically.",
    "On eight-plus-hour port days, this tour pairs well with an early independent harbour walk or a late return after a morning city highlights excursion, though most guests treat it as their single headline activity.",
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
    "Requires at least six hours ashore — do not book on four-hour port calls.",
    "Confirm pickup time on disembarkation and avoid late ship clearance.",
    "Keep 45 minutes before all aboard for coach return to the cruise port.",
    "Bring layers — viewpoints can be windy even on mild days.",
  ],
  faqs: [
    {
      question: "How long is the Fjord and Island Scenic Tour?",
      answer:
        "Most operators run five to six hours including coach transfers and photo stops through the Sunnmøre region.",
    },
    {
      question: "Is this tour suitable for short port calls?",
      answer:
        "No. It needs at least six hours ashore. Shorter calls should choose walking tours, Mount Aksla, or Alnes Lighthouse instead.",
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
    {
      question: "Can I combine this with a city tour?",
      answer:
        "On eight-plus-hour port days, some itineraries offer combined packages. Otherwise treat this as your main activity for the day.",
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
  bookingLabel: "Book this excursion",
  ctaTitle: "Ready to book your scenic fjord tour?",
  ctaText:
    "Explore Sunnmøre fjords and islands with timing built for six-to-eight-hour cruise port calls.",
};
