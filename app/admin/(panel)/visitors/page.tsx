import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BarList, Card, Country, Loading, PageTitle, RangeTabs, duration, formatTime } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/server/auth";
import { parseRange, recentSessions, systems, topCities, topCountries } from "@/lib/server/analytics";

export const metadata: Metadata = { title: "Visitors" };

async function Body({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  await requireAdmin();
  const sp = await searchParams;
  const days = parseRange(sp.range);
  const country = typeof sp.country === "string" && /^[A-Z]{2}$|^LOCAL$/.test(sp.country) ? sp.country : null;
  const [sessions, countries, cities, oses] = await Promise.all([
    recentSessions(days, 200, country),
    topCountries(days),
    topCities(days),
    systems(days),
  ]);

  return (
    <>
      <PageTitle title="Visitors" lead="Every visit: where it came from, which pages were opened and for how long.">
        <RangeTabs current={days} base="/admin/visitors" extra={country ? `&country=${country}` : ""} />
      </PageTitle>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Countries">
          <BarList
            rows={countries}
            format={(c) => (
              <Link href={`/admin/visitors?range=${days}&country=${c ?? ""}`} className="hover:text-accent">
                <Country code={c} />
              </Link>
            )}
          />
        </Card>
        <Card title="Cities">
          <BarList rows={cities} empty="City appears once the site is live on Vercel." />
        </Card>
        <Card title="Operating systems">
          <BarList rows={oses} />
        </Card>
      </div>

      <Card
        className="mt-6"
        title={country ? `Visits from ${country}` : "All visits"}
        action={country ? <Link href={`/admin/visitors?range=${days}`} className="text-[14px] font-semibold text-accent">Clear filter</Link> : null}
      >
        {sessions.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-foreground/45">No visits in this period yet.</p>
        ) : (
          <div className="-mx-6 overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-[14px]">
              <thead className="border-y border-border-light bg-paper text-[12px] font-semibold uppercase text-foreground/50">
                <tr>
                  <th className="px-6 py-3">When</th>
                  <th className="px-3 py-3">Location</th>
                  <th className="px-3 py-3">Device</th>
                  <th className="px-3 py-3">Came from</th>
                  <th className="px-3 py-3">Pages visited</th>
                  <th className="px-3 py-3">Time</th>
                  <th className="px-6 py-3">Form</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-light">
                {sessions.map((s) => (
                  <tr key={s.session_id} className="align-top">
                    <td className="whitespace-nowrap px-6 py-3 text-foreground/70">{formatTime(s.started)}</td>
                    <td className="px-3 py-3">
                      <Country code={s.country} />
                      {(s.city || s.region) && <span className="block text-[13px] text-foreground/50">{[s.city, s.region].filter(Boolean).join(", ")}</span>}
                    </td>
                    <td className="px-3 py-3 text-foreground/70">
                      {s.device}
                      <span className="block text-[13px] text-foreground/50">{s.browser} · {s.os}</span>
                    </td>
                    <td className="px-3 py-3 text-foreground/70">
                      {s.referrer_host ?? "Direct"}
                      {s.utm_source && <span className="block text-[13px] text-accent">utm: {s.utm_source}</span>}
                    </td>
                    <td className="max-w-[340px] px-3 py-3">
                      <span className="font-semibold">{s.pages}</span>
                      <span className="block break-words text-[13px] text-foreground/55">{s.journey}</span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-foreground/70">{duration(s.duration_ms)}</td>
                    <td className="px-6 py-3">
                      {s.lead_id ? (
                        <Link href={`/admin/leads#lead-${s.lead_id}`} className="rounded-full bg-emerald-100 px-2.5 py-1 text-[12px] font-bold text-emerald-700">
                          Submitted
                        </Link>
                      ) : (
                        <span className="text-foreground/35">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <p className="mt-4 text-[13px] text-foreground/45">
        Visitors are counted without cookies and IP addresses are not stored. A visitor is identified by an anonymous id that changes every day.
      </p>
    </>
  );
}

export default function VisitorsPage(props: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return (
    <Suspense fallback={<Loading />}>
      <Body {...props} />
    </Suspense>
  );
}
