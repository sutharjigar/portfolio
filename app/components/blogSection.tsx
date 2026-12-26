"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock, Loader2, BookOpen } from "lucide-react";
import PageHeader from "./shared/PageHeader";
import { reveal } from "@/app/lib/animations";
import { MEDIUM_CORS_PROXY, MEDIUM_PROFILE_URL, MEDIUM_USERNAME } from "@/app/lib/constants";
import type { MediumPost } from "@/app/lib/types";
import { estimateReadTime, formatDate, parseRSSXML, stripHtml } from "@/app/lib/utils";

export default function BlogSection() {
  const [posts, setPosts] = useState<MediumPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(MEDIUM_CORS_PROXY, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("fetch failed");
        return r.text();
      })
      .then((xml) => {
        const parsed = parseRSSXML(xml);
        if (parsed.length > 0) setPosts(parsed);
        else setError(true);
        setLoading(false);
      })
      .catch((e) => {
        if (e.name === "AbortError") return;
        setError(true);
        setLoading(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <PageHeader
        eyebrow="Writing"
        title="Notes on building with AI and backends"
        description="Articles on AI engineering, backend systems, system design and the things I build — synced from Medium."
      />

      <div className="pb-24">
        {loading && (
          <div role="status" className="flex items-center justify-center gap-2 py-20 text-sm text-muted-foreground">
            <Loader2 className="size-4 animate-spin text-primary" /> Loading articles…
          </div>
        )}

        {!loading && error && (
          <div className="surface px-6 py-12 text-center">
            <BookOpen className="mx-auto mb-3 size-6 text-muted-foreground" aria-hidden />
            <p className="text-sm text-muted-foreground">Couldn&apos;t load the articles right now.</p>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-link mt-2 inline-block text-sm font-medium text-primary"
            >
              Read on Medium (@{MEDIUM_USERNAME}) →
            </a>
          </div>
        )}

        {!loading && !error && (
          <>
            <ul className="space-y-3">
              {posts.map((post, i) => (
                <motion.li key={post.link || i} {...reveal(Math.min(i, 5) * 0.04)}>
                  <a
                    href={post.link || MEDIUM_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group surface surface-hover block p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-[15px] font-semibold leading-snug tracking-tight transition-colors group-hover:text-primary">
                        {post.title}
                      </h2>
                      <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                    </div>
                    <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
                      {stripHtml(post.description)}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3" /> {formatDate(post.pubDate)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3" /> {estimateReadTime(post.description)}
                      </span>
                      {post.categories.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-md bg-muted px-1.5 py-0.5 font-mono">{tag}</span>
                      ))}
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-link mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary"
            >
              View all on Medium <ArrowUpRight className="size-3.5" />
            </a>
          </>
        )}
      </div>
    </>
  );
}
