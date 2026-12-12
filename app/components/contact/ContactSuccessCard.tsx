import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT_EMAIL } from "@/app/lib/constants";
import type { ContactChannel } from "@/app/lib/types";

interface Props {
  channel: ContactChannel;
  copied: boolean;
  onReset: () => void;
}

export function ContactSuccessCard({ channel, copied, onReset }: Props) {
  return (
    <motion.div
      role="status"
      initial={{ scale: 0.97, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      className="surface border-primary/30 bg-accent/40 px-6 py-12 text-center"
    >
      <CheckCircle2 className="mx-auto mb-4 size-9 text-primary" aria-hidden />
      {channel === "email" ? (
        <>
          <h2 className="text-base font-semibold">Your mail app should be open</h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
            Hit <strong className="text-foreground">Send</strong> there. Nothing opened? Write to me at{" "}
            <a className="animated-link font-medium text-primary" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </>
      ) : channel === "linkedin" ? (
        <>
          <h2 className="text-base font-semibold">LinkedIn is open</h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
            Your message is pre-filled — just hit <strong className="text-foreground">Send</strong> there to reach me.
          </p>
        </>
      ) : (
        <>
          <h2 className="text-base font-semibold">{copied ? "Message copied — X is open" : "X is open"}</h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
            {copied
              ? "Open a direct message on my profile and paste it in. If the message button is missing, my DMs are closed — use LinkedIn or email instead."
              : "Your browser blocked clipboard access, so go back and copy your message before sending it to me on X."}
          </p>
        </>
      )}
      <Button variant="outline" size="lg" className="mt-6" onClick={onReset}>
        Write another
      </Button>
    </motion.div>
  );
}
