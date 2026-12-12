import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import PageShell from "@/app/components/shared/PageShell";
import Metrics from "@/app/components/shared/Metrics";
import Reveal from "@/app/components/shared/Reveal";
import { PROJECTS } from "@/app/lib/data";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <PageShell>
      <article className="pb-24 pt-10 sm:pt-14">
        <Link href="/#work" className="animated-link inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-3.5" /> All work
        </Link>

        <header className="mt-8">
          <p className="eyebrow mb-3">{p.kind}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h1>
          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{p.summary}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
            {p.company && <span>{p.company}</span>}
            {p.period && <span className="font-mono">{p.period}</span>}
            {p.link && (
              <a
                href={p.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
              >
                {p.link.label} <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </header>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {p.results.map((r) => (
            <div key={r.label} className="bg-card px-4 py-4">
              <dd className="text-xl font-semibold tracking-tight tabular-nums">{r.value}</dd>
              <dt className="mt-1 text-[11px] leading-snug text-muted-foreground">{r.label}</dt>
            </div>
          ))}
        </dl>

        {p.architecture && (
          <Reveal className="mt-12">
            <h2 className="mb-4 text-lg font-semibold tracking-tight">Architecture</h2>
            <ol className="flex flex-wrap items-center gap-2">
              {p.architecture.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-md border border-border bg-card px-3 py-2 font-mono text-xs">{step}</span>
                  {i < p.architecture!.length - 1 && <ChevronRight className="size-3.5 text-muted-foreground" aria-hidden />}
                </li>
              ))}
            </ol>
          </Reveal>
        )}

        <Reveal className="mt-12">
          <h2 className="mb-4 text-lg font-semibold tracking-tight">What I built</h2>
          <ul className="space-y-3">
            {p.points.map((pt) => (
              <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-muted-foreground">
                <span aria-hidden className="absolute left-0 top-[0.8em] h-px w-3 bg-primary/70" />
                <Metrics text={pt} />
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-12">
          <h2 className="mb-4 text-lg font-semibold tracking-tight">Stack</h2>
          <ul className="flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <li key={t} className="rounded-md border border-border bg-card px-2.5 py-1.5 font-mono text-xs">{t}</li>
            ))}
          </ul>
        </Reveal>

        <Link
          href={`/projects/${next.slug}`}
          className="surface surface-hover group mt-16 flex items-center justify-between gap-4 p-5"
        >
          <div>
            <p className="eyebrow mb-1">Next project</p>
            <p className="text-sm font-semibold">{next.title}</p>
          </div>
          <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
        </Link>
      </article>
    </PageShell>
  );
}
