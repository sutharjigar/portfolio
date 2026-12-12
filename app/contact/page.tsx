import type { Metadata } from "next";
import PageShell from "@/app/components/shared/PageShell";
import ContactSection from "@/app/components/contactSection";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <PageShell>
      <ContactSection />
    </PageShell>
  );
}
