"use client";

import { Linkedin, Loader2, Mail, Send, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ContactChannel, ContactFormData } from "@/app/lib/types";
import { ContactSuccessCard } from "./ContactSuccessCard";

interface ContactFormCardProps {
  form: ContactFormData;
  loading: boolean;
  submitted: boolean;
  channel: ContactChannel;
  copied: boolean;
  onChannelChange: (channel: ContactChannel) => void;
  onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
}

const FIELD =
  "w-full rounded-lg border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-shadow focus:border-ring focus:outline-none focus:ring-3 focus:ring-ring/25";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

const CHANNELS = [
  { id: "email" as const, label: "Email", Icon: Mail, hint: "Opens your mail app with the message ready to send." },
  { id: "linkedin" as const, label: "LinkedIn", Icon: Linkedin, hint: "Opens a pre-filled LinkedIn message." },
  { id: "x" as const, label: "X", Icon: Twitter, hint: "Copies your message and opens my X profile." },
];

export function ContactFormCard({
  form, loading, submitted, channel, copied, onChannelChange, onChange, onSubmit, onReset,
}: ContactFormCardProps) {
  if (submitted) return <ContactSuccessCard channel={channel} copied={copied} onReset={onReset} />;
  const active = CHANNELS.find((c) => c.id === channel)!;

  return (
    <form className="surface space-y-4 p-5 sm:p-6" onSubmit={onSubmit}>
      <fieldset>
        <legend className="eyebrow mb-2">Send via</legend>
        <div role="radiogroup" className="grid grid-cols-3 gap-1 rounded-lg border border-border bg-muted p-1">
          {CHANNELS.map(({ id, label, Icon }) => (
            <label
              key={id}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-md px-2 py-2 text-[13px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring ${
                channel === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <input
                type="radio"
                name="channel"
                value={id}
                checked={channel === id}
                onChange={() => onChannelChange(id)}
                className="sr-only"
              />
              <Icon className="size-3.5" aria-hidden /> {label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field id="name" label="Name">
          <input id="name" type="text" name="name" required autoComplete="name" value={form.name} onChange={onChange} placeholder="Your name" className={FIELD} />
        </Field>
        <Field id="email" label="Email">
          <input id="email" type="email" name="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder="you@example.com" className={FIELD} />
        </Field>
      </div>
      <Field id="subject" label="Subject">
        <input id="subject" type="text" name="subject" value={form.subject} onChange={onChange} placeholder="What’s this about?" className={FIELD} />
      </Field>
      <Field id="message" label="Message">
        <textarea id="message" rows={5} name="message" required value={form.message} onChange={onChange} placeholder="Tell me about the role, project or idea…" className={`${FIELD} resize-none`} />
      </Field>
      <div className="flex flex-wrap items-center gap-3 pt-1">
        <Button type="submit" size="lg" disabled={loading} className="h-10 gap-2 px-4 text-sm">
          {loading ? <><Loader2 className="size-4 animate-spin" /> Opening…</> : <><Send className="size-4" /> {channel === "email" ? "Open email" : channel === "linkedin" ? "Send on LinkedIn" : "Copy & open X"}</>}
        </Button>
        <p className="text-xs text-muted-foreground">{active.hint}</p>
      </div>
    </form>
  );
}
