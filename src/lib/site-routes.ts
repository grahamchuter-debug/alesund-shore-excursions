export const siteRoutes = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  {
    path: "/excursions",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/alesund-highlights-mount-aksla",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/alesund-walking-tour",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/alnes-lighthouse",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/atlantic-ocean-park",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/excursions/fjord-island-scenic-tour",
    priority: 0.9,
    changeFrequency: "weekly" as const,
  },
  {
    path: "/alesund-port-guide",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/one-day-in-alesund",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
  {
    path: "/is-alesund-worth-visiting",
    priority: 0.8,
    changeFrequency: "monthly" as const,
  },
] as const;
