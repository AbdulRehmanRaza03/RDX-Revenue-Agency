import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BarList, Card, Country, DailyChart, Loading, PageTitle, RangeTabs, Stat, duration, formatTime, timeAgo } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import {
  browsers,
  dailySeries,
  devices,
  listLeads,
  overview,
  parseRange,
  recentSessions,
  topCountries,
  topEvents,
  topPages,
  topReferrers,
  topSources,
} from "@/lib/server/analytics";

export const metadata: Metadata = { title: "Overview" };

const EVENT_LABELS: Record<string, string> = {
  booking_click: "Booking link clicks",
  contact_cta_click: "Contact button clicks",
  email_click: "Email link clicks",
  phone_click: "Phone link clicks",
};

async function Body({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const days = parseRange((await searchParams).range);
  const [o, series, pages, countries, refs, sources, devs, brs, events, sessions, leads] = await Promise.all([
    overview(days),
    dailySeries(days),
    topPages(days),
    topCountries(days),
    topReferrers(days),
    topSources(days),
    devices(days),
    browsers(days),
    topEvents(days),
    recentSessions(days, 8),
    listLeads(),
  ]);

  return (
    <>
      <PageTitle title="Overview" lead="Who is visiting, from where, and what they do on your website.">
        <RangeTabs current={days} base="/admin" />
      </PageTitle>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Unique visitors" value={o.visitors} hint={`${o.sessions} visits`} tone="blue" />
        <Stat label="Page views" value={o.pageviews} hint={`Avg. ${duration(o.avgSeconds * 1000)} per page`} />
        <Stat label="Form submissions" value={o.leads} hint={`${o.conversion}% of visits`} tone="green" />
        <Stat label="Online now" value={o.live} hint={`Bounce rate ${o.bounceRate}%`} tone="live" />
      </div>

      <Card title="Traffic by day" className="mt-6">
        <DailyChart data={series} />
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Top pages">
          <BarList rows={pages} />
        </Card>
        <Card title="Countries">
          <BarList rows={countries} format={(c) => <Country code={c} />} />
        </Card>
        <Card title="Where visitors came from">
          <BarList rows={refs} />
        </Card>
        <Card title="Campaign source (UTM)">
          <BarList rows={sources.filter((s) => s.label !== "none")} empty="No tagged campaign links yet. Add ?utm_source=linkedin to links you share." />
        </Card>
        <Card title="Devices">
          <BarList rows={devs} />
        </Card>
        <Card title="Browsers">
          <BarList rows={brs} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card title="Latest visits" className="lg:col-span-2" action={<Link href={`/admin/visitors?range=${days}`} className="text-[14px] font-semibold text-accent">See all</Link>}>
          {sessions.length === 0 ? (
            <p className="py-6 text-center text-[14px] text-foreground/45">No visits yet.</p>
          ) : (
            <ul className="divide-y divide-border-light">
              {sessions.map((s) => (
                <li key={s.session_id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-[14px]">
                  <span className="min-w-0">
                    <span className="font-semibold"><Country code={s.country} /></span>
                    {s.city && <span className="text-foreground/50"> · {s.city}</span>}
                    <span className="block truncate text-foreground/55">{s.journey}</span>
                  </span>
                  <span className="text-right text-foreground/50">
                    {s.lead_id && <span className="mr-2 rounded-full bg-emerald-100 px-2 py-0.5 text-[12px] font-bold text-emerald-700">Filled a form</span>}
                    {s.pages} pages · {timeAgo(s.ended)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Clicks that matter">
          {events.length === 0 ? (
            <p className="py-6 text-center text-[14px] text-foreground/45">No clicks recorded yet.</p>
          ) : (
            <ul className="space-y-3">
              {events.map((e) => (
                <li key={e.name} className="flex justify-between text-[14px]">
                  <span>{EVENT_LABELS[e.name] ?? e.name}</span>
                  <span className="font-bold">{e.n}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      <Card title="Newest form submissions" className="mt-6" action={<Link href="/admin/leads" className="text-[14px] font-semibold text-accent">Open inbox</Link>}>
        {leads.length === 0 ? (
          <p className="py-6 text-center text-[14px] text-foreground/45">No form submissions yet.</p>
        ) : (
          <ul className="divide-y divide-border-light">
            {leads.slice(0, 5).map((l) => (
              <li key={l.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-[14px]">
                <span>
                  <span className="font-semibold">{l.full_name ?? "No name"}</span>
                  <span className="text-foreground/55"> · {l.company ?? l.email}</span>
                </span>
                <span className="text-foreground/50">{l.form} · {formatTime(l.created_at)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}

export default function OverviewPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Body {...props} />
    </Suspense>
  );
}
