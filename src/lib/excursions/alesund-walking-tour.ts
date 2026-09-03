import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

export const alesundWalkingTourExcursion: ExcursionData = {
  slug: "alesund-walking-tour",
  path: "/excursions/alesund-walking-tour",
  title: "Alesund Walking Tour",
  headline: "Alesund Walking Tour for Cruise Passengers",
  lead: "The best short-port city option — a guided walk through Art Nouveau architecture, the harbourfront, local history, and the compact town centre, with short and extended route options.",
  metaTitle: "Alesund Walking Tour for Cruise Passengers",
  metaDescription:
    "Guided Alesund walking tour for cruise passengers. Art Nouveau architecture, harbourfront, local history, and town centre — short and extended options for your port call.",
  heroImage: siteImages.walkingTour,
  heroImageAlt: imageAlts.walkingTourCard,
  heroBadge: "Best short-port city option in Alesund",
  summary: {
    duration: "Approx. 1.5–3 hours (short or extended)",
    meetingPoint:
      "Central Alesund near Brosundet, cruise berths, or tourist information",
    returnReassurance:
      "Compact routes designed for shorter port calls with gangway buffer",
    bestFor:
      "Cruise passengers with under six hours ashore who want authentic city culture on foot",
  },
  snapshotCards: [
    { label: "Options", value: "Short (1.5h) or extended (3h) routes" },
    { label: "Fitness level", value: "Easy walking on paved streets" },
    { label: "Port call fit", value: "Ideal for under 4–6 hour visits" },
    { label: "Ends near", value: "Harbour and cruise-friendly areas" },
  ],
  gallery: [
    { src: siteImages.artNouveau, alt: imageAlts.artNouveau },
    { src: siteImages.harbour, alt: imageAlts.harbour },
    { src: siteImages.waterfront, alt: imageAlts.waterfront },
    { src: siteImages.mountAksla, alt: imageAlts.mountAksla },
  ],
  highlights: [
    "Art Nouveau architecture and Jugendstilsenteret district",
    "Brosundet harbourfront and Molja lighthouse views",
    "Local history from the 1904 fire to modern maritime Alesund",
    "Compact town centre walkable from most cruise berths",
    "Short and extended tour options for different port lengths",
    "Easy pacing with return-to-ship friendly timings",
  ],
  description: [
    "When your ship offers limited hours ashore, a focused walking tour delivers the most Alesund per minute. Guides lead you along Brosundet where ornate buildings reflect in the canal, through streets lined with turrets and decorative facades, and into the stories behind Norway's Art Nouveau capital.",
    "The short option — typically around 90 minutes — covers the harbourfront, key architectural highlights, and central viewpoints without overcommitting your schedule. The extended route adds deeper commentary, additional photo stops, and more time in the historic centre when you have four to six hours ashore.",
    "Because the tour stays within the compact city core, you keep margin for independent lunch, souvenir shopping, or a quick climb toward Mount Aksla if your schedule allows. That flexibility makes the walking tour the anchor recommendation for under-four-hour port calls in our Cruise Smart Planner.",
    "Designed for cruise passengers, meeting points sit within walking distance of most berths. The pace suits mixed fitness levels on paved streets, though sensible footwear helps on occasional inclines.",
  ],
  durationOptions: [
    {
      title: "Short walking tour",
      duration: "Approx. 1 hour 30 minutes",
      startingPoint: "Central Alesund near Brosundet or cruise berths",
      stops: [
        "Harbourfront and Brosundet canal",
        "Art Nouveau street highlights",
        "Town centre and local history commentary",
      ],
      tourEnd: "Near harbour or cruise-friendly drop-off points",
    },
    {
      title: "Extended walking tour",
      duration: "Approx. 3 hours",
      startingPoint: "Central Alesund near Brosundet or tourist information",
      stops: [
        "Harbourfront and Molja lighthouse views",
        "Art Nouveau district with deeper architectural commentary",
        "Jugendstilsenteret area and historic town centre",
        "Additional photo stops and local stories",
      ],
      tourEnd: "Near harbour with time for independent exploration",
    },
  ],
  included: [
    "Locally guided Alesund walking tour (short or extended)",
    "Commentary on Art Nouveau architecture and harbour history",
    "Route paced for typical cruise port timings",
  ],
  notIncluded: [
    "Food, drinks, and personal purchases",
    "Museum admission at Jugendstilsenteret",
    "Mount Aksla transport or step climb",
    "Gratuities and personal expenses",
  ],
  timingAdvice: [
    "Choose the short option for under-four-hour port calls; extended suits four-to-six-hour visits.",
    "Disembark promptly on busy turnaround days — guided groups can fill quickly.",
    "Keep 30–45 minutes before all aboard for the walk back to your gangway.",
    "Ask your guide where the tour ends so you can plan any independent time near the harbour.",
  ],
  faqs: [
    {
      question: "What is the difference between short and extended walking tours?",
      answer:
        "The short tour runs about 90 minutes covering harbourfront and key Art Nouveau highlights. The extended option runs around three hours with deeper commentary and additional stops in the historic centre.",
    },
    {
      question: "Is the walking tour good for short port calls?",
      answer:
        "Yes. It is our top recommendation for under-four-hour port days when lighthouse or fjord tours will not fit comfortably.",
    },
    {
      question: "How much walking is involved?",
      answer:
        "Expect easy walking on paved streets and harbour promenades. The route is not strenuous and stays within the compact town centre.",
    },
    {
      question: "Can I combine the walking tour with Mount Aksla?",
      answer:
        "On longer port days, many guests walk the city first then visit Aksla independently or book the Highlights tour. Confirm your all-aboard time before adding a second activity.",
    },
    {
      question: "Where does the tour meet in Alesund?",
      answer:
        "Meeting points are typically near Brosundet or central cruise berths within walking distance of most ships. Check your voucher the night before for the exact location.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Alesund Walking Tour" },
  ],
  relatedLinks: [
    {
      label: "Highlights & Mount Aksla",
      href: "/excursions/alesund-highlights-mount-aksla",
    },
    { label: "Atlantic Ocean Park", href: "/excursions/atlantic-ocean-park" },
    { label: "One day in Alesund", href: "/one-day-in-alesund" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Read the walking tour notes, then compare other Ålesund options",
  ctaText:
    "Use these notes to understand short-port city fit, then compare Mount Aksla, Alnes and fjord-island options. This site does not sell tickets.",
};
