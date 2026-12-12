import { SKILL_CATEGORIES } from "@/app/lib/data";
import SectionHeader from "../shared/SectionHeader";
import Reveal from "../shared/Reveal";

export default function Skills() {
  return (
    <section>
      <Reveal>
        <SectionHeader index="04" title="Technical skills" />
        <dl className="divide-y divide-border rounded-xl border border-border bg-card">
          {SKILL_CATEGORIES.map(({ icon: Icon, label, items }) => (
            <div key={label} className="grid gap-2.5 px-4 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4">
              <dt className="flex items-center gap-2 text-[13px] font-medium">
                <Icon className="size-3.5 text-primary" aria-hidden />
                {label}
              </dt>
              <dd className="flex flex-wrap gap-1.5">
                {items.map((s) => (
                  <span key={s} className="rounded-md bg-muted px-2 py-1 text-[12px] text-secondary-foreground">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
