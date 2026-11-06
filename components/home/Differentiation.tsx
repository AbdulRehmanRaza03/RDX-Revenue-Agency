import Image from "next/image";
import { differentiationPoints } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";
import { images } from "@/lib/images";

/**
 * Differentiation & methodology (Section 8.1.4).
 * How we work — honest, without trash-talking competitors.
 * Features a relevant image + value-point cards.
 */
export function Differentiation() {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                What we stand for
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-foreground/70">
                We are not trying to be the biggest agency — just the one that
                is honest about the work and the results.
              </p>
              <div className="mt-6 relative overflow-hidden rounded-xl border border-border-light shadow-sm dark:border-border-dark">
                <Image
                  src={images.dataResearch}
                  alt="Professional data research and business intelligence"
                  width={1200}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-5">
            {differentiationPoints.map((point, i) => (
              <Reveal key={point.title} delay={i * 0.05}>
                <div className="group h-full rounded-xl border border-border-light bg-surface-light p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/40 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                    {point.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
