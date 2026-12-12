import type { Metadata } from "next";
import PageShell from "@/app/components/shared/PageShell";
import PageHeader from "@/app/components/shared/PageHeader";
import UserSection from "@/app/components/userSection";

export const metadata: Metadata = { title: "Stack" };

export default function Uses() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Stack"
        title="Tools I build with"
        description="The languages, frameworks, infrastructure and AI tooling I reach for in production work."
      />
      <UserSection />
    </PageShell>
  );
}
