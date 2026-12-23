import Image from "next/image";
import { CtaButtons } from "@/components/ui/cta-buttons";
import { photos } from "@/lib/photos";

/**
 * Homepage hero: the promise on the left, one large high-resolution photo
 * on the right. Nothing layered over the photo.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-border-light bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-blue-tint px-4 py-1.5 text-[15px] font-semibold text-accent-hover">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            Outbound for B2B SaaS &amp; IT companies
          </p>
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-foreground sm:text-6xl lg:text-[4rem]">
            B2B lead generation that books meetings with decision-makers.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70 sm:text-xl">
            We research your market, verify every decision-maker by hand and
            run personalized cold email and calling — so your sales team spends
            its time in real conversations, not cleaning lists.
          </p>

          <CtaButtons className="mt-9" align="left" size="lg" />

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-border-light pt-6">
            <div>
              <dt className="text-[14px] text-foreground/55">Start with</dt>
              <dd className="mt-1 text-[17px] font-semibold text-foreground">30-day pilot</dd>
            </div>
            <div>
              <dt className="text-[14px] text-foreground/55">Pilot price</dt>
              <dd className="mt-1 text-[17px] font-semibold text-foreground">$500 one time</dd>
            </div>
            <div>
              <dt className="text-[14px] text-foreground/55">Contract</dt>
              <dd className="mt-1 text-[17px] font-semibold text-foreground">No lock-in</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-paper shadow-[0_50px_100px_-50px_rgb(8_11_17/0.55)] lg:aspect-[5/5.2]">
            <Image
              src={photos.hero}
              alt="A B2B sales team reviewing growth charts together in a bright modern office"
              fill
              priority
              quality={90}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
