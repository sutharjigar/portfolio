import type { Metadata } from "next";
import PageShell from "@/app/components/shared/PageShell";
import Newsletter from "@/app/components/newsLetterSection";

export const metadata: Metadata = { title: "Newsletter" };

export default function NewsletterPage() {
  return (
    <PageShell>
      <Newsletter />
    </PageShell>
  );
}
