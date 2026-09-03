import { imageAlts, siteImages } from "@/lib/site-images";

export type AlesundTourCard = {
  href: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  accent: "blue" | "red";
};

export const alesundTourCards: readonly AlesundTourCard[] = [
  {
    href: "/excursions/alesund-highlights-mount-aksla",
    image: siteImages.highlightsTour,
    imageAlt: imageAlts.highlightsCard,
    title: "Alesund Highlights & Mount Aksla Shore Excursion",
    description:
      "Headline city tour with Mount Aksla viewpoint, town centre, Art Nouveau district, and harbour views. Ålesund's signature cruise-friendly introduction.",
    accent: "blue",
  },
  {
    href: "/excursions/alesund-walking-tour",
    image: siteImages.walkingTour,
    imageAlt: imageAlts.walkingTourCard,
    title: "Alesund Walking Tour for Cruise Passengers",
    description:
      "Guided walk through Art Nouveau architecture, the harbourfront, local history, and the compact town centre. Short and extended options available.",
    accent: "red",
  },
  {
    href: "/excursions/alnes-lighthouse",
    image: siteImages.alnesLighthouse,
    imageAlt: imageAlts.alnesCard,
    title: "Alnes Lighthouse Shore Excursion",
    description:
      "Coastal outing to Godøya island with Atlantic scenery, lighthouse visit, and photography stops along the open ocean.",
    accent: "blue",
  },
  {
    href: "/excursions/atlantic-ocean-park",
    image: siteImages.atlanticOceanPark,
    imageAlt: imageAlts.oceanParkCard,
    title: "Atlantic Ocean Park Experience",
    description:
      "Family-friendly visit to Atlanterhavsparken with aquarium exhibits, marine wildlife, and coastal setting west of Alesund.",
    accent: "red",
  },
  {
    href: "/excursions/fjord-island-scenic-tour",
    image: siteImages.fjordIsland,
    imageAlt: imageAlts.fjordIslandCard,
    title: "Fjord & Island Scenic Tour from Alesund",
    description:
      "Scenic drive through the Sunnmøre region with island communities, fjord viewpoints, and coastal landscapes. Needs a long, confirmed day.",
    accent: "blue",
  },
] as const;

export const alesundTourListItems = alesundTourCards.map((tour) => ({
  name: tour.title,
  description: tour.description,
}));
