"use client";

import * as React from "react";
import {
  Handshake,
  Target,
  Building2,
  Users,
  Database,
  Mail,
  Activity,
  FileBarChart2,
  type LucideIcon,
} from "lucide-react";
import { operationalPipeline } from "@/lib/content";
import { Reveal } from "@/components/ui/reveal";

const iconMap: Record<string, LucideIcon> = {
  handshake: Handshake,
  target: Target,
  building: Building2,
  users: Users,
  database: Database,
  mail: Mail,
  activity: Activity,
  report: FileBarChart2,
};

/**
 * "How We Operate" — animated operational workflow pipeline (8 stages).
 * A workflow DEMONSTRATION (not a live client campaign). Animated progress
 * indicator moves through the stages; no fabricated live metrics.
 */
export function OperationalPipeline() {
  const [activeStage, setActiveStage] = React.useState(0);

  // Animate the active stage marker in a loop (workflow demonstration only).
  React.useEffect(() => {
    const id = setInterval(() => {
      setActiveStage((s) => (s + 1) % operationalPipeline.length);
    }, 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="bg-surface-light py-20 dark:bg-surface-dark">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              How we operate
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-foreground/70">
              An end-to-end workflow that turns a client&apos;s requirements
              into qualified prospects — demonstration only, not live campaign
              data.
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          {/* Progress bar */}
          <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-border-light dark:bg-border-dark">
            <div
              className="h-full rounded-full bg-accent transition-all duration-700 ease-in-out"
              style={{
                width: `${((activeStage + 1) / operationalPipeline.length) * 100}%`,
              }}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {operationalPipeline.map((stage, i) => {
              const Icon = iconMap[stage.icon] ?? Target;
              const isActive = i === activeStage;
              const isDone = i < activeStage;
              return (
                <div
                  key={stage.title}
                  className={`relative rounded-xl border p-5 transition-all duration-300 ${
                    isActive
                      ? "border-accent bg-accent/5 shadow-md"
                      : isDone
                        ? "border-border-light bg-background dark:border-border-dark"
                        : "border-border-light bg-background/60 dark:border-border-dark"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg ${
                        isActive
                          ? "bg-accent text-white"
                          : isDone
                            ? "bg-surface-light text-accent dark:bg-surface-dark"
                            : "bg-surface-light text-foreground/50 dark:bg-surface-dark"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-foreground/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-foreground">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/70">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-foreground/50">
            This is a workflow demonstration. It does not show live client
            activity or campaign metrics.
          </p>
        </div>
      </div>
    </section>
  );
}
