import { SUMMARY } from "@/app/lib/data";
import SectionHeader from "../shared/SectionHeader";
import Reveal from "../shared/Reveal";

export default function Summary() {
  return (
    <section aria-labelledby="summary">
      <Reveal>
        <SectionHeader index="01" title="Summary" />
        <div id="summary" className="space-y-4 text-[15px] leading-[1.75] text-muted-foreground">
          {SUMMARY.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
