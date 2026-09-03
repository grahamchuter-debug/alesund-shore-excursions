/**
 * Image provenance registry for Alesund Shore Excursions.
 * NEW IMAGE SOURCING IS NOT AUTHORISED without verified rights.
 */

export type ImageProvenance = {
  key: string;
  urlOrPath: string;
  status:
    | "KEEP"
    | "REPLACE"
    | "WRONG_LOCATION"
    | "DUPLICATE"
    | "PROVENANCE_UNKNOWN"
    | "BROKEN";
  notes: string;
};

export const alesundImageProvenance: readonly ImageProvenance[] = [
  {
    key: "hero",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/%C3%85lesund_Aksla_lub_2025-07-28_img36_Aussicht.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Ålesund from Mount Aksla. Rights later-hardening.",
  },
  {
    key: "mountAksla",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/d/db/%C3%85lesund_Aksla_lub_2025-07-28_img36_Aussicht.jpg",
    status: "KEEP",
    notes: "Same verified Ålesund Aksla asset as hero.",
  },
  {
    key: "harbour",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/c/c7/%C3%85lesund_Hafen_lub_2025-07-28_img04.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Ålesund harbour. Rights later-hardening.",
  },
  {
    key: "artNouveau",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/0/01/%C3%85lesund%2C_ville_Art_nouveau_20100325_134904.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Clearly labelled Ålesund Art Nouveau.",
  },
  {
    key: "artNouveauStreet",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/5/55/Art_nouveau_facade_%288488657490%29.jpg",
    status: "PROVENANCE_UNKNOWN",
    notes:
      "Generic Art Nouveau facade filename with no clear Ålesund location. Removed from local galleries; prefer artNouveau, harbour and Aksla assets.",
  },
  {
    key: "worthVisiting",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/a/af/%C3%85lesund_Aksla_lub_2025-07-28_img17_Aussicht.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Ålesund Aksla panorama.",
  },
  {
    key: "alnesLighthouse",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/3/38/Alnes_Fyr_%28Alnes_Lighthouse%29_-_Giske%2C_Norway_2022-07-02_%2801%29.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Alnes Lighthouse, Giske near Ålesund.",
  },
  {
    key: "alnesCoast",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/4/45/Alnes_lighthouse%2C_Norway_-_panoramio.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons / Panoramio-era Alnes coastline.",
  },
  {
    key: "atlanticOceanPark",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/2/28/Salmo_trutta_Trout_Aquarium_Atlanterhavsparken_Norway.jpg",
    status: "KEEP",
    notes: "Interior aquarium exhibit at Atlanterhavsparken. Alt text reflects interior.",
  },
  {
    key: "atlanticOceanParkExterior",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/7/72/Kabeljau_Atlanterhavsparken_Norway.jpg",
    status: "REPLACE",
    notes:
      "Interior cod tank, not an exterior building view. Alt corrected for honesty; exterior gallery slots use harbour instead.",
  },
  {
    key: "fjordIsland",
    urlOrPath:
      "https://upload.wikimedia.org/wikipedia/commons/3/31/%C3%85lesund_Hafen_lub_2025-07-28_img03.jpg",
    status: "KEEP",
    notes: "Wikimedia Commons. Ålesund harbour / archipelago context.",
  },
  {
    key: "sisterPortCards",
    urlOrPath:
      "src/lib/site-images.ts flam/bergen/stavanger related-port cards",
    status: "KEEP",
    notes:
      "Related-port assets in explore-norwegian-ports. Not labelled as Ålesund local.",
  },
] as const;
