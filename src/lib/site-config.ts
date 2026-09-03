import { imageAlts, siteImages } from "@/lib/site-images";

export const siteConfig = {
  name: "Alesund Shore Excursions",
  url: "https://alesundshoreexcursions.com",
  locale: "en_GB",
  tagline: "City time or a longer scenic day from an Ålesund cruise berth",
  defaultDescription:
    "Independent Ålesund cruise-port planning: Art Nouveau walks, Mount Aksla viewpoints, Alnes Lighthouse, fjord-island scenery and published ship schedules for your day ashore.",
  defaultOgImage: siteImages.hero,
  defaultOgImageAlt: imageAlts.hero,
  copyrightEntity: "Alesund Shore Excursions",
  shoreExcursionsPath: "/excursions",
  plannerPath: "/one-day-in-alesund",
  schedulePath: "/ship-schedule",
  nationalAuthorityUrl: "https://norwayshoreexcursions.com",
  contactEmail: "hello@alesundshoreexcursions.com",
  contactEmailVerified: true,
} as const;
