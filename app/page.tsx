import PageShell from "@/app/components/shared/PageShell";
import Hero from "@/app/components/hero";
import AboutSection from "@/app/components/aboutSection";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <AboutSection />
    </PageShell>
  );
}
