import Image from "next/image";
import Link from "next/link";
import { teamMembers } from "@/lib/social-proof";
import { photos } from "@/lib/photos";

/** "The team behind your campaign" — the real RDX team over a team photo. */
export function TeamRoles() {
  const members = teamMembers.slice(0, 6);
  if (members.length === 0) return null;

  return (
    <section aria-labelledby="team-heading" className="relative isolate overflow-hidden bg-ink py-24 text-white sm:py-28">
      <Image
        src={photos.teamDesk}
        alt=""
        fill
        sizes="100vw"
        quality={85}
        className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/90 via-ink/85 to-ink/95" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2
              id="team-heading"
              className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl"
            >
              The team behind your campaign.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75 sm:text-xl">
              Every client works with the same in-house specialists — strategy,
              research, deliverability, campaigns and reporting. Nothing is
              handed to anonymous freelancers.
            </p>
          </div>
          <Link
            href="/team"
            className="inline-flex h-12 shrink-0 items-center justify-center rounded-md bg-white px-6 text-[16px] font-semibold text-ink transition-colors hover:bg-blue-tint"
          >
            Meet the full team
          </Link>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <li
              key={m.name}
              className="flex gap-5 rounded-2xl border border-white/15 bg-white/[0.08] p-6 backdrop-blur-md transition-colors hover:border-white/35"
            >
              {m.photoUrl ? (
                <Image src={m.photoUrl} alt={m.name} width={64} height={64} className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-white/30" />
              ) : (
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-accent font-display text-[18px] font-bold text-white">
                  {m.initials}
                </span>
              )}
              <div className="min-w-0">
                <p className="text-[18px] font-semibold">{m.name}</p>
                <p className="text-[15px] font-medium text-[#8db4ff]">{m.role}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/70">{m.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
