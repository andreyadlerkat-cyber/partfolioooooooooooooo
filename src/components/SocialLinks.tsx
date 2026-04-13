import type { SocialLink } from "../data/portfolio";
import { cn } from "../utils/cn";
import { IconGithub, IconMail, IconTelegram, IconVK } from "./icons";

function iconFor(kind: SocialLink["kind"]) {
  switch (kind) {
    case "github":
      return IconGithub;
    case "telegram":
      return IconTelegram;
    case "vk":
      return IconVK;
    case "email":
      return IconMail;
    default:
      return null;
  }
}

export function SocialLinks({
  links,
  className,
}: {
  links: SocialLink[];
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)}>
      {links.map((l) => {
        const Icon = iconFor(l.kind);
        return (
          <li key={`${l.kind}-${l.label}`}>
            <a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noreferrer" : undefined}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10 dark:focus-visible:ring-offset-slate-950"
            >
              {Icon ? <Icon className="h-4 w-4" /> : null}
              {l.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
