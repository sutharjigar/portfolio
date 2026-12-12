import PageHeader from "./shared/PageHeader";
import { CONTACT_EMAIL } from "@/app/lib/constants";

/** Placeholder — the newsletter isn't live yet and isn't linked from the nav. */
export default function Newsletter() {
  return (
    <>
      <PageHeader
        eyebrow="Newsletter"
        title="Coming soon"
        description="I'm not running a newsletter yet. For now, follow along on the blog or reach out directly."
      />
      <p className="pb-24 text-sm text-muted-foreground">
        Questions?{" "}
        <a className="animated-link font-medium text-primary" href={`mailto:${CONTACT_EMAIL}`}>
          {CONTACT_EMAIL}
        </a>
      </p>
    </>
  );
}
