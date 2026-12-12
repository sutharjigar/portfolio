"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/app/lib/animations";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  aside?: React.ReactNode;
}

/** Title block used at the top of every inner page. */
export default function PageHeader({ eyebrow, title, description, aside }: PageHeaderProps) {
  return (
    <motion.header {...fadeUp(0)} className="pb-10 pt-14 sm:pt-16">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">{eyebrow}</p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        </div>
        {aside}
      </div>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{description}</p>
    </motion.header>
  );
}
