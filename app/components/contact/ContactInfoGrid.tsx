"use client";
import { motion } from "framer-motion";
import { CONTACT_INFO_ITEMS } from "@/app/lib/data";
import { reveal } from "@/app/lib/animations";

export function ContactInfoGrid() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {CONTACT_INFO_ITEMS.map(({ icon: Icon, label, value, href }, i) => {
        const body = (
          <>
            <Icon className="mb-3 size-4 text-primary" aria-hidden />
            <p className="eyebrow">{label}</p>
            <p className="mt-1 break-words text-[13px] font-medium">{value}</p>
          </>
        );
        return (
          <motion.div key={label} {...reveal(i * 0.05)}>
            {href ? (
              <a href={href} className="surface surface-hover block h-full p-4">{body}</a>
            ) : (
              <div className="surface h-full p-4">{body}</div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
