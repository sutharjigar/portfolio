import type { Metadata } from "next";
import PageShell from "@/app/components/shared/PageShell";
import BlogSection from "@/app/components/blogSection";

export const metadata: Metadata = { title: "Writing" };

export default function Blogs() {
  return (
    <PageShell>
      <BlogSection />
    </PageShell>
  );
}
