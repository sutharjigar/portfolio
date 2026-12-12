"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/app/lib/animations";
import { CONTACT_EMAIL, CONTACT_LOCATION } from "@/app/lib/constants";
import { HERO_TAGS, NAME, ROLE, STATS, TAGLINE } from "@/app/lib/data";

export default function Hero() {
  return (
    <section className="relative">
      {/* decorative background */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[-50vw] -top-14 bottom-0 -z-10 overflow-hidden">
        <div className="hero-wash absolute inset-0" />
        <div className="bg-grid absolute inset-0" />
      </div>

      <div className="pb-12 pt-14 sm:pt-20">
        <motion.div {...fadeUp(0)} className="flex items-center gap-4">
          <div className="relative shrink-0">
            <Image
              src="/x.jpeg"
              alt={`${NAME}, ${ROLE}`}
              width={72}
              height={72}
              priority
              className="h-[72px] w-[72px] rounded-full object-cover ring-1 ring-border"
            />
            <span className="absolute -bottom-0.5 -right-0.5 grid h-4 w-4 place-items-center rounded-full bg-background">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
              </span>
            </span>
          </div>
          <div className="space-y-1">
            <p className="eyebrow flex items-center gap-1.5">
              <MapPin className="size-3" aria-hidden /> {CONTACT_LOCATION}
            </p>
            <p className="text-xs font-medium text-success">Open to opportunities</p>
          </div>
        </motion.div>

        <motion.h1 {...fadeUp(0.08)} className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">
          {NAME}
          <span className="mt-1 block text-primary">{ROLE}</span>
        </motion.h1>

        <motion.p {...fadeUp(0.16)} className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-[17px]">
          {TAGLINE}
        </motion.p>

        <motion.ul {...fadeUp(0.22)} aria-label="Core technologies" className="mt-6 flex flex-wrap gap-1.5">
          {HERO_TAGS.map((t) => (
            <li key={t} className="rounded-md border border-border bg-card px-2 py-1 font-mono text-[11px] text-secondary-foreground">
              {t}
            </li>
          ))}
        </motion.ul>

        <motion.div {...fadeUp(0.28)} className="mt-8 flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className={cn(buttonVariants({ size: "lg" }), "h-10 gap-2 px-4 text-sm")}
          >
            <Mail className="size-4" /> Email me
          </a>
          <a
            href="/resume.pdf"
            download="Jigar_Suthar_Resume.pdf"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-10 gap-2 px-4 text-sm")}
          >
            <Download className="size-4" /> Resume
          </a>
          <Link
            href="/contact"
            className="animated-link ml-1 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            Other ways to reach me <ArrowRight className="size-3.5" />
          </Link>
        </motion.div>

        <motion.dl {...fadeUp(0.36)} className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-card px-4 py-4">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-xl font-semibold tracking-tight tabular-nums sm:text-[22px]">{s.value}</dd>
              <p aria-hidden className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
