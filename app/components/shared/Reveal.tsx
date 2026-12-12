"use client";
import { motion } from "framer-motion";
import { reveal } from "@/app/lib/animations";

/** Scroll-reveal wrapper (fires once). */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li";
}) {
  const Comp = motion[as];
  return (
    <Comp {...reveal(delay)} className={className}>
      {children}
    </Comp>
  );
}
