import { GraduationCap, Trophy } from "lucide-react";
import { ACHIEVEMENTS, EDUCATION } from "@/app/lib/data";
import SectionHeader from "../shared/SectionHeader";
import Reveal from "../shared/Reveal";

export default function EducationAchievements() {
  return (
    <section>
      <Reveal>
        <SectionHeader index="05" title="Education & achievements" />
        <div className="grid gap-4 sm:grid-cols-2">
          <article className="surface p-5">
            <GraduationCap className="size-4 text-primary" aria-hidden />
            <h3 className="mt-3 text-sm font-semibold leading-snug">{EDUCATION.institution}</h3>
            <p className="mt-1 text-[13px] text-muted-foreground">{EDUCATION.degree}</p>
            <p className="eyebrow mt-3 normal-case tracking-normal">
              {EDUCATION.period} · GPA {EDUCATION.gpa}
            </p>
          </article>
          {ACHIEVEMENTS.map((a) => (
            <article key={a.title} className="surface p-5">
              <Trophy className="size-4 text-primary" aria-hidden />
              <h3 className="mt-3 text-sm font-semibold">{a.title}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{a.detail}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
