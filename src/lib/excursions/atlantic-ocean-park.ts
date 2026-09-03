import type { ExcursionData } from "@/lib/excursion-types";
import { imageAlts, siteImages } from "@/lib/site-images";

export const atlanticOceanParkExcursion: ExcursionData = {
  slug: "atlantic-ocean-park",
  path: "/excursions/atlantic-ocean-park",
  title: "Atlantic Ocean Park",
  headline: "Atlantic Ocean Park Experience",
  lead: "Family-friendly visit to Atlanterhavsparken — Northern Europe's distinctive saltwater aquarium built into the coastal landscape, with marine wildlife and hands-on exhibits west of Alesund.",
  metaTitle: "Atlantic Ocean Park Experience from Alesund",
  metaDescription:
    "Visit Atlanterhavsparken Atlantic Ocean Park from Alesund. Aquarium, marine wildlife, family-friendly exhibits, and return-to-ship timing for cruise passengers.",
  heroImage: siteImages.atlanticOceanPark,
  heroImageAlt: imageAlts.atlanticOceanPark,
  heroBadge: "Family-friendly Alesund shore excursion",
  summary: {
    duration: "Approx. 2.5–3.5 hours including transfer",
    meetingPoint: "Central Alesund or direct transfer from cruise port area",
    returnReassurance:
      "Timed for four-to-six-hour port calls with return buffer",
    bestFor:
      "Families, wildlife enthusiasts, and guests who want an engaging indoor-outdoor attraction on moderate port days",
  },
  snapshotCards: [
    { label: "Location", value: "Tueneset, 3 km west of Alesund centre" },
    { label: "Fitness level", value: "Easy" },
    { label: "Port call fit", value: "Best for 4–6 hour visits" },
    { label: "Style", value: "Aquarium, seal bay, coastal tanks" },
  ],
  gallery: [
    { src: siteImages.atlanticOceanPark, alt: imageAlts.atlanticOceanPark },
    { src: siteImages.harbour, alt: imageAlts.harbour },
    { src: siteImages.waterfront, alt: imageAlts.waterfront },
    { src: siteImages.artNouveau, alt: imageAlts.artNouveau },
  ],
  highlights: [
    "Atlanterhavsparken — one of Northern Europe's largest saltwater aquariums",
    "Marine wildlife including seals, otters, and Atlantic species",
    "Outdoor tanks using natural seawater from the coast",
    "Family-friendly exhibits and feeding demonstrations",
    "Coastal setting at Tueneset with ocean views",
    "Strong fit for four-to-six-hour port calls",
  ],
  description: [
    "Atlanterhavsparken — the Atlantic Ocean Park — is built directly into the coastal landscape at Tueneset, just west of Alesund centre. Unlike conventional aquariums, large outdoor tanks use natural seawater pumped from the Atlantic, giving an authentic window into Norwegian marine life.",
    "Inside and out you encounter cod, trout, seals in the seal bay, and seasonal feeding demonstrations that engage all ages. The park combines education with spectacle — ideal when weather makes outdoor touring less appealing or when travelling with children who need a structured, engaging activity.",
    "Most cruise-friendly visits run two to three hours on site plus transfer time, making this a practical choice for four-to-six-hour port calls. It pairs less naturally with long scenic drives, so guests on eight-plus-hour schedules often combine it with a morning city tour or Mount Aksla visit.",
    "Pre-booking transfers is recommended on peak days when multiple ships call Alesund and family excursions fill quickly.",
  ],
  included: [
    "Return transfer from Alesund (when booked as shore excursion)",
    "Atlantic Ocean Park admission",
    "Free time to explore exhibits and seal bay",
  ],
  notIncluded: [
    "Food, drinks, and gift shop purchases",
    "Optional premium experiences unless stated",
    "Independent transport if not booked via operator",
    "Gratuities and personal expenses",
  ],
  timingAdvice: [
    "Best when you have four to six hours ashore — enough for transfer, visit, and return buffer.",
    "Check feeding demonstration times on arrival to plan your visit efficiently.",
    "Keep 45 minutes before all aboard for transfer back to the cruise port.",
    "Combine with a harbour lunch if your schedule allows independent dining after the visit.",
  ],
  faqs: [
    {
      question: "How far is Atlantic Ocean Park from Alesund cruise port?",
      answer:
        "Atlanterhavsparken sits at Tueneset, about three kilometres west of the city centre — typically 10–15 minutes by road from cruise berths.",
    },
    {
      question: "Is Atlantic Ocean Park good for families?",
      answer:
        "Yes. It is one of the most family-friendly shore excursions in Alesund, with seals, interactive exhibits, and manageable visit duration.",
    },
    {
      question: "How long should I allow for a visit?",
      answer:
        "Plan two to three hours on site plus transfer time. Most shore excursion packages run two and a half to three and a half hours total.",
    },
    {
      question: "Can I visit independently from the cruise port?",
      answer:
        "Yes, though organised transfers simplify timing. Taxis and local buses serve Tueneset — always confirm return transport against your all-aboard time.",
    },
    {
      question: "Is the aquarium open in winter?",
      answer:
        "Opening hours vary seasonally. Check current schedules before booking, especially on shoulder-season cruise calls.",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Excursions", href: "/excursions" },
    { label: "Atlantic Ocean Park" },
  ],
  relatedLinks: [
    { label: "Alesund walking tour", href: "/excursions/alesund-walking-tour" },
    { label: "Alnes Lighthouse", href: "/excursions/alnes-lighthouse" },
    { label: "One day in Alesund", href: "/one-day-in-alesund" },
  ],
  bookingHref: "/excursions",
  bookingLabel: "Explore this excursion",
  ctaTitle: "Read the Atlantic Ocean Park notes, then compare other options",
  ctaText:
    "Use these notes to judge aquarium fit for your hours ashore, then compare city and coastal options. This site does not sell tickets.",
};
