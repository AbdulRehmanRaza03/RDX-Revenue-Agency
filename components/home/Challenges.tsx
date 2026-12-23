import { CalendarX, Globe2, ListX, Repeat, SearchX, FileQuestion } from "lucide-react";

const tones = [
  { card: "bg-blue-50 border-blue-100", chip: "bg-blue-600 text-white" },
  { card: "bg-violet-50 border-violet-100", chip: "bg-violet-600 text-white" },
  { card: "bg-amber-50 border-amber-100", chip: "bg-amber-500 text-white" },
  { card: "bg-emerald-50 border-emerald-100", chip: "bg-emerald-600 text-white" },
  { card: "bg-rose-50 border-rose-100", chip: "bg-rose-600 text-white" },
  { card: "bg-cyan-50 border-cyan-100", chip: "bg-cyan-600 text-white" },
];

const challenges = [
  {
    icon: CalendarX,
    title: "Not enough qualified meetings",
    body: "Your closers have time, but the calendar is thin and next quarter depends on referrals and luck.",
  },
  {
    icon: SearchX,
    title: "Reps stuck researching",
    body: "Account executives lose hours every week building lists and guessing who to email, instead of selling.",
  },
  {
    icon: ListX,
    title: "Lists that bounce",
    body: "Bought or scraped data is months old. Emails bounce, replies dry up and your domain lands in spam.",
  },
  {
    icon: Globe2,
    title: "Breaking into a new market",
    body: "You want buyers in the US, UK or UAE but have no local network and no idea who decides.",
  },
  {
    icon: Repeat,
    title: "A past agency sent volume, not quality",
    body: "Thousands of generic emails, a handful of unqualified calls and nothing you could build on.",
  },
  {
    icon: FileQuestion,
    title: "No clear view of what works",
    body: "You can't tell which messages, segments or channels actually turn into meetings.",
  },
];

/** "Challenges you can hand to us" — the problems RDX is hired to solve. */
export function Challenges() {
  return (
    <section aria-labelledby="challenges-heading" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="challenges-heading"
            className="font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-foreground sm:text-5xl"
          >
            Problems you can hand over to us.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-foreground/70 sm:text-xl">
            Most of our clients came to us with at least one of these. Each
            one has a clear fix — and it starts with research, not volume.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map(({ icon: Icon, title, body }, i) => {
            const t = tones[i % tones.length];
            return (
              <li key={title} className={`rounded-3xl border p-8 transition-transform hover:-translate-y-1 ${t.card}`}>
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg ${t.chip}`}>
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-[1.4rem] font-bold leading-tight tracking-tight text-foreground">{title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-foreground/70">{body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
