import type { Metadata } from "next";
import Link from "next/link";

import { ContentPage } from "@/components/content-page";
import { ShipScheduleMonthCards } from "@/components/ship-schedule-month-cards";
import {
  alesundScheduleIntegrity,
  formatScheduleDate,
  getAlesundMonthSummaries,
  scheduleDisclaimer,
  shipScheduleHubPath,
} from "@/lib/alesund-schedules";
import { imageAlts, siteImages } from "@/lib/site-images";
import { buildPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Ålesund Cruise Ship Schedule",
  description:
    "Browse Ålesund cruise ship schedules by month. View arrival times, departure times, and cruise lines visiting Ålesund, Norway to plan your shore day.",
  path: shipScheduleHubPath,
});

export default function ShipScheduleHubPage() {
  const months = getAlesundMonthSummaries();
  const firstLabel = alesundScheduleIntegrity.firstDate
    ? formatScheduleDate(alesundScheduleIntegrity.firstDate)
    : "";
  const lastLabel = alesundScheduleIntegrity.lastDate
    ? formatScheduleDate(alesundScheduleIntegrity.lastDate)
    : "";

  return (
    <ContentPage
      title="Ålesund cruise ship schedule"
      lead={`Published calls for Ålesund from ${firstLabel} to ${lastLabel}. Find your month, check arrival and departure times, then decide between city time and a longer scenic outing.`}
      heroImage={siteImages.hero}
      heroImageAlt={imageAlts.hero}
      pagePath={shipScheduleHubPath}
      pageDescription={metadata.description as string}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Ship schedule" },
      ]}
      ctaTitle="Plan your Ålesund port day"
      ctaText="Once you know your hours ashore, compare Art Nouveau walks, Mount Aksla, Alnes Lighthouse and fjord-island options with a clear return buffer."
      ctaHref="/one-day-in-alesund"
      ctaButtonLabel="Plan your Ålesund day"
      relatedLinks={[
        { label: "Ålesund shore excursions", href: "/excursions" },
        { label: "One day in Ålesund", href: "/one-day-in-alesund" },
        { label: "Port guide", href: "/alesund-port-guide" },
        { label: "Is Ålesund worth visiting?", href: "/is-alesund-worth-visiting" },
      ]}
    >
      <section>
        <p className="rounded border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-950">
          {scheduleDisclaimer}
        </p>
        <p className="mt-4 text-base leading-7 text-slate-700">
          This local timetable is filtered from the Norway Shore Excursions master
          schedule: {alesundScheduleIntegrity.total} Ålesund calls,{" "}
          {alesundScheduleIntegrity.byYear["2026"] ?? 0} in 2026,{" "}
          {alesundScheduleIntegrity.byYear["2027"] ?? 0} in 2027 and{" "}
          {alesundScheduleIntegrity.byYear["2028"] ?? 0} in 2028, across{" "}
          {alesundScheduleIntegrity.uniqueShips} ships.
        </p>
      </section>

      <section>
        <h2>Browse by month</h2>
        <ShipScheduleMonthCards months={months} />
      </section>

      <section>
        <h2>Why ship times matter in Ålesund</h2>
        <p>
          A short call usually suits the Art Nouveau centre and harbour. Mount
          Aksla can still fit when the steps or coach run are confirmed. Alnes
          Lighthouse and fjord-island routes need more hours and a generous
          return buffer. Published duration alone does not prove a longer scenic
          day will fit.
        </p>
        <p>
          Continue to{" "}
          <Link href="/one-day-in-alesund">one day in Ålesund</Link>,{" "}
          <Link href="/excursions">excursion options</Link>, the{" "}
          <Link href="/alesund-port-guide">port guide</Link>, or{" "}
          <Link href="/is-alesund-worth-visiting">is Ålesund worth visiting?</Link>.
        </p>
      </section>
    </ContentPage>
  );
}
