"use client";
import { motion } from "framer-motion";
import { STACK_SECTIONS } from "@/app/lib/data";
import { reveal } from "@/app/lib/animations";

/** Stack page body — reads from app/lib/data.ts */
export default function UserSection() {
  return (
    <div className="grid gap-4 pb-24 sm:grid-cols-2">
      {STACK_SECTIONS.map(({ icon: Icon, title, items }, i) => (
        <motion.section
          key={title}
          {...reveal(i * 0.04)}
          className="surface p-5 sm:first:col-span-2"
          aria-labelledby={`stack-${i}`}
        >
          <div className="mb-4 flex items-center gap-2.5">
            <span className="grid size-7 place-items-center rounded-md bg-accent text-accent-foreground">
              <Icon className="size-3.5" aria-hidden />
            </span>
            <h2 id={`stack-${i}`} className="text-sm font-semibold tracking-tight">{title}</h2>
          </div>
          <dl className="space-y-3.5">
            {items.map((it) => (
              <div key={it.name}>
                <dt className="font-mono text-[12px] font-medium text-foreground">{it.name}</dt>
                <dd className="mt-0.5 text-[13px] leading-relaxed text-muted-foreground">{it.description}</dd>
              </div>
            ))}
          </dl>
        </motion.section>
      ))}
    </div>
  );
}
