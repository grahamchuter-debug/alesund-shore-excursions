import type { Metadata } from "next";
import Link from "next/link";

import { CruisePortDayPlanner } from "@/components/cruise-port-day-planner";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { TourCard } from "@/components/tour-card";
import {
  alesundScheduleIntegrity,
  formatScheduleDate,
} from "@/lib/alesund-schedules";
import { alesundTourCards, alesundTourListItems } from "@/lib/alesund-tours";
import { siteConfig } from "@/lib/site-config";
import { imageAlts, siteImages } from "@/lib/site-images";
import { buildPageMetadata } from "@/lib/site-metadata";
import {
  buildFaqSchema,
  buildItemListSchema,
  buildWebPageSchema,
} from "@/lib/site-schema";

const pageMeta = {
  title:
    "Alesund Shore Excursions | Cruise Port Tours & Art Nouveau Guides for Passengers",
  description:
    "Plan your Ålesund cruise port day: Art Nouveau walks, Mount Aksla viewpoints, Alnes Lighthouse, fjord-island scenery, published ship schedules, and return-to-ship friendly planning.",
  path: "/",
} as const;

export const metadata: Metadata = buildPageMetadata({
  ...pageMeta,
  ogImage: siteImages.hero,
  ogImageAlt: imageAlts.hero,
  absoluteTitle: true,
});

const homeFaqs = [
  {
    question: "Is this site for cruise passengers calling at Ålesund?",
    answer:
      "Yes. This is an independent Ålesund cruise-port planning site. It helps you choose between city time and a longer scenic day, check published ship calls, and leave a return buffer. Confirm final timings with your cruise line.",
  },
  {
    question: "Should I stay in the city or take a longer scenic outing?",
    answer:
      "City time suits Art Nouveau streets and Mount Aksla when the pier is close and hours are limited. Alnes Lighthouse and the fjord-island coach need more confirmed time and a generous buffer. Pick one main direction unless tickets and timing are already locked in.",
  },
  {
    question: "Can I do Mount Aksla and Alnes because my ship stays all day?",
    answer:
      "Published hours ashore are not enough. Combining them needs confirmed transfers and a clear return margin. This site does not invent current coach or lighthouse operation.",
  },
  {
    question: "Can I book shore excursions on this site?",
    answer:
      "This site is for planning and discovery. There is no live booking checkout here. Use the excursion pages and guides to understand options, then arrange tours through operators or your usual booking channel.",
  },
] as const;

export default function Home() {
  const firstLabel = alesundScheduleIntegrity.firstDate
    ? formatScheduleDate(alesundScheduleIntegrity.firstDate)
    : "";
  const lastLabel = alesundScheduleIntegrity.lastDate
    ? formatScheduleDate(alesundScheduleIntegrity.lastDate)
    : "";
  const featured = alesundTourCards.slice(0, 3);
  const remaining = alesundTourCards.slice(3);

  return (
    <>
      <JsonLd
        data={[
          buildWebPageSchema({
            path: pageMeta.path,
            title: pageMeta.title,
            description: pageMeta.description,
          }),
          buildItemListSchema(alesundTourListItems),
          buildFaqSchema(homeFaqs),
        ]}
      />
      <main>
        <PageHero
          image={siteImages.hero}
          imageAlt={imageAlts.hero}
          className="min-h-[28rem] md:min-h-[32rem]"
        >
          <p className="hero-eyebrow mb-3 text-xs font-semibold uppercase tracking-[0.2em]">
            {siteConfig.name}
          </p>
          <h1 className="mb-5 max-w-4xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Your ship is in Ålesund. City time or a longer scenic day?
          </h1>
          <p className="max-w-2xl text-base leading-7 text-white/90 sm:text-lg">
            Art Nouveau streets and Mount Aksla close to the pier, or Alnes and
            the islands when the clock allows. Choose one main direction, then
            keep time to get back.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/excursions"
              className="btn-primary w-full justify-center sm:w-auto"
            >
              Explore Ålesund excursions
            </Link>
            <Link
              href="/ship-schedule"
              className="btn-secondary w-full justify-center sm:w-auto"
            >
              Check your ship schedule
            </Link>
          </div>
        </PageHero>

        <section className="border-b border-[var(--border-light)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Two Ålesund days</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              City time versus a longer scenic day
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              The inventory on this site already splits that way. Use the
              one-day guide for hours, not as proof that Alnes and a fjord-island
              coach will combine.
            </p>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  City time
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Art Nouveau walks and Mount Aksla when you want the harbour
                  town itself. Compact berths make this the default on shorter
                  calls.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/excursions/alesund-walking-tour"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
                  >
                    Ålesund walking tour
                  </Link>
                  <Link
                    href="/excursions/alesund-highlights-mount-aksla"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
                  >
                    Highlights and Mount Aksla
                  </Link>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-slate-900">
                  Longer scenic day
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Alnes Lighthouse on Godøya or a Sunnmøre fjord-island coach
                  when you have a long, confirmed window. Hours ashore still do
                  not guarantee fit.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/excursions/alnes-lighthouse"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
                  >
                    Alnes Lighthouse
                  </Link>
                  <Link
                    href="/excursions/fjord-island-scenic-tour"
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
                  >
                    Fjord and island scenic tour
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[var(--border-light)] bg-surface-muted py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Find your ship</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Check when your ship is in Ålesund
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              {alesundScheduleIntegrity.total} published Ålesund calls from{" "}
              {firstLabel} to {lastLabel}. Arrival and departure times shape
              what is realistic ashore. Always confirm with your cruise line.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/ship-schedule" className="btn-outline-dark">
                Open Ålesund ship schedule
              </Link>
              <Link
                href="/one-day-in-alesund"
                className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
              >
                Then plan your hours
              </Link>
            </div>
          </div>
        </section>

        <section id="tours" className="scroll-mt-24 py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Excursion options</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Experiences already on this site
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Five products. No invented prices. Durations are approximate. Keep
              a return buffer. This site does not sell tickets.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featured.map((tour) => (
                <TourCard key={tour.href} {...tour} />
              ))}
            </div>
            {remaining.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                {remaining.map((tour) => (
                  <TourCard key={tour.href} {...tour} />
                ))}
              </div>
            ) : null}
            <p className="mt-8">
              <Link
                href="/excursions"
                className="text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
              >
                Compare all Ålesund excursions
              </Link>
            </p>
          </div>
        </section>

        <section className="border-y border-[var(--border-light)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">City and coast</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Stacking stops is a stretch, not a timetable result
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Mount Aksla plus Alnes, or a fjord-island coach after a city walk,
              needs a long confirmed day. Ship duration alone cannot prove it.
              Confirm each outing separately and leave buffer before all aboard.
            </p>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">First time in Ålesund</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Useful planning guides
            </h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  href: "/alesund-port-guide",
                  title: "Cruise port guide",
                  text: "Pier layout toward Brosundet, Aksla steps and coach pickups.",
                },
                {
                  href: "/one-day-in-alesund",
                  title: "One day in Ålesund",
                  text: "Sample shapes for short, classic and longer port calls.",
                },
                {
                  href: "/is-alesund-worth-visiting",
                  title: "Is Ålesund worth visiting?",
                  text: "Honest context if you are deciding how to spend hours ashore.",
                },
              ].map((item) => (
                <li
                  key={item.href}
                  className="border-t border-[var(--border-light)] pt-5"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    <Link
                      href={item.href}
                      className="underline-offset-4 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="planner"
          className="scroll-mt-24 border-y border-[var(--border-light)] bg-surface-muted py-14 sm:py-16"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Port-day planning</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Think in hours, harbour wind and return buffer
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              Use published times as a planning start. This Cruise Smart Planner
              helps you think through the day. It does not invent coach
              operation or attraction hours.
            </p>
            <div className="mt-8">
              <CruisePortDayPlanner />
            </div>
          </div>
        </section>

        <section className="py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="section-eyebrow">Norway beyond Ålesund</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Planning other Norwegian ports?
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              For multi-port itineraries, the national planning site covers the
              wider Norway cruise picture.
            </p>
            <a
              href={siteConfig.nationalAuthorityUrl}
              className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-[var(--norway-blue)] underline-offset-4 hover:underline"
            >
              Norway Shore Excursions
            </a>
          </div>
        </section>

        <section className="border-y border-[var(--border-light)] bg-[var(--surface)] py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="section-eyebrow">FAQ</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Ålesund cruise questions
            </h2>
            <dl className="mt-8 space-y-6">
              {homeFaqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold text-slate-900">{faq.question}</dt>
                  <dd className="mt-2 text-sm leading-6 text-slate-600">
                    {faq.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-navy py-14 text-white sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h2 className="text-2xl font-semibold sm:text-3xl">
              Ålesund planning concierge
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
              {siteConfig.contactEmailVerified
                ? `Questions about shaping an Ålesund port day? Email ${siteConfig.contactEmail}.`
                : "A destination email is being prepared. Until then, use the schedule, one-day guide and excursion pages on this site."}
            </p>
            <Link href="/contact" className="btn-primary mt-6">
              Contact
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
