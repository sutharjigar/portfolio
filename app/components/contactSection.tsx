"use client";
import { useState } from "react";
import { CONTACT_EMAIL, LINKEDIN_MESSAGING_NAME, TWITTER_URL } from "@/app/lib/constants";
import type { ContactChannel, ContactFormData } from "@/app/lib/types";
import { buildContactMessage, buildLinkedinMessageUrl, buildMailtoUrl } from "@/app/lib/utils";
import PageHeader from "./shared/PageHeader";
import { ContactAvailability } from "./contact/ContactAvailability";
import { ContactFormCard } from "./contact/ContactFormCard";
import { ContactInfoGrid } from "./contact/ContactInfoGrid";

const EMPTY: ContactFormData = { name: "", email: "", subject: "", message: "" };

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [channel, setChannel] = useState<ContactChannel>("email");
  const [copied, setCopied] = useState(true);
  const [form, setForm] = useState<ContactFormData>(EMPTY);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm(EMPTY);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    if (channel === "email") {
      window.location.href = buildMailtoUrl(CONTACT_EMAIL, form.name, form.email, form.subject, form.message);
      setCopied(true);
    } else if (channel === "linkedin") {
      const url = buildLinkedinMessageUrl(LINKEDIN_MESSAGING_NAME, form.name, form.email, form.subject, form.message);
      window.open(url, "_blank", "noopener,noreferrer");
      setCopied(true);
    } else {
      // X has no pre-filled DM link without a numeric user id, so copy the
      // message to the clipboard and open the profile for the visitor to paste.
      const body = buildContactMessage(form.name, form.email, form.subject, form.message);
      let ok = true;
      try {
        await navigator.clipboard.writeText(body);
      } catch {
        ok = false;
      }
      setCopied(ok);
      window.open(TWITTER_URL, "_blank", "noopener,noreferrer");
    }

    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let’s build something"
        description="Open to full-time full stack and AI engineering roles, collaborations and interesting problems. Email is the fastest way to reach me — LinkedIn and X work too."
        aside={<ContactAvailability />}
      />
      <div className="space-y-6 pb-24">
        <ContactInfoGrid />
        <ContactFormCard
          form={form}
          loading={loading}
          submitted={submitted}
          channel={channel}
          copied={copied}
          onChannelChange={setChannel}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onReset={handleReset}
        />
      </div>
    </>
  );
}
