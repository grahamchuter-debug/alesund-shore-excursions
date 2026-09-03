import {
  getAlesundMonthSummaries,
  shipScheduleHubPath,
  shipScheduleMonthPath,
} from "@/lib/alesund-schedules";

const staticRoutes = [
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
  {
    path: shipScheduleHubPath,
    priority: 0.85,
    changeFrequency: "weekly" as const,
  },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/about", priority: 0.5, changeFrequency: "yearly" as const },
] as const;

export function getSiteRoutes() {
  const monthRoutes = getAlesundMonthSummaries().map((month) => ({
    path: shipScheduleMonthPath(month.slug),
    priority: 0.7,
    changeFrequency: "weekly" as const,
  }));
  return [...staticRoutes, ...monthRoutes];
}

export const siteRoutes = staticRoutes;
