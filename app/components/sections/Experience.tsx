import { EXPERIENCE } from "@/app/lib/data";
import SectionHeader from "../shared/SectionHeader";
import Reveal from "../shared/Reveal";
import Metrics from "../shared/Metrics";

export default function Experience() {
  return (
    <section>
      <Reveal>
        <SectionHeader index="02" title="Experience" />
      </Reveal>

      <ol className="relative space-y-10 border-l border-border pl-6 sm:pl-8">
        {EXPERIENCE.map((job, i) => (
          <Reveal as="li" key={job.company} delay={i * 0.05} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background sm:-left-[37px] ${
                job.current ? "bg-primary ring-4 ring-primary/15" : "bg-muted-foreground/50"
              }`}
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-[15px] font-semibold tracking-tight">
                {job.role} <span className="font-normal text-muted-foreground">·</span>{" "}
                <span className="text-primary">{job.company}</span>
              </h3>
              <p className="eyebrow whitespace-nowrap normal-case tracking-normal">{job.period}</p>
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {job.location}
              {job.note && <> · <span className="text-foreground/80">{job.note}</span></>}
            </p>
            <ul className="mt-4 space-y-2.5">
              {job.bullets.map((b) => (
                <li key={b} className="relative pl-4 text-sm leading-relaxed text-muted-foreground">
                  <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2 bg-primary/60" />
                  <Metrics text={b} />
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
