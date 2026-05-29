import { imageAlts, siteImages } from "@/lib/site-images";

export const siteConfig = {
  name: "Alesund Shore Excursions",
  url: "https://alesundshoreexcursions.com",
  locale: "en_GB",
  defaultDescription:
    "Independent Alesund cruise port guides and shore excursion planning for passengers visiting Norway's Art Nouveau coastal town, Mount Aksla viewpoints, and Sunnmøre fjord scenery.",
  defaultOgImage: siteImages.hero,
  defaultOgImageAlt: imageAlts.hero,
  copyrightEntity: "Alesund Shore Excursions",
  shoreExcursionsPath: "/excursions",
} as const;
