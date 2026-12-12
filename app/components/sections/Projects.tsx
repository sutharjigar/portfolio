import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/app/lib/data";
import SectionHeader from "../shared/SectionHeader";
import Reveal from "../shared/Reveal";
import Metrics from "../shared/Metrics";

export default function Projects() {
  return (
    <section id="work" className="scroll-mt-20">
      <Reveal>
        <SectionHeader index="03" title="Selected work" description="Open a project for the full case study." />
      </Reveal>
      <div className="space-y-4">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.04}>
            <article className="surface surface-hover group relative p-5 sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow mb-1.5">{p.kind}</p>
                  <h3 className="text-base font-semibold tracking-tight">
                    {/* stretched link: the whole card is clickable */}
                    <Link href={`/projects/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">
                      {p.title}
                    </Link>
                  </h3>
                </div>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative z-10 inline-flex shrink-0 items-center gap-1 rounded-md border border-border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
                  >
                    {p.link.label} <ArrowUpRight className="size-3.5" />
                  </a>
                )}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground/85">{p.summary}</p>
              <ul className="mt-3 space-y-2">
                {p.points.slice(0, 2).map((pt) => (
                  <li key={pt} className="relative pl-4 text-[13px] leading-relaxed text-muted-foreground">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2 bg-primary/60" />
                    <Metrics text={pt} />
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-md bg-muted px-2 py-1 font-mono text-[11px] text-muted-foreground">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                  Case study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
