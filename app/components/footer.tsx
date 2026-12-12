import { Github, Linkedin, Twitter } from "lucide-react";
import { GITHUB_URL, LINKEDIN_PROFILE_URL, TWITTER_URL } from "@/app/lib/constants";
import { NAME } from "@/app/lib/data";

const LINKS = [
  { href: GITHUB_URL, label: "GitHub", Icon: Github },
  { href: LINKEDIN_PROFILE_URL, label: "LinkedIn", Icon: Linkedin },
  { href: TWITTER_URL, label: "X (Twitter)", Icon: Twitter },
];

export default function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex w-full max-w-3xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {NAME}. Built with Next.js &amp; Tailwind.
        </p>
        <div className="flex items-center gap-1">
          {LINKS.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="grid h-8 w-8 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Icon className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
