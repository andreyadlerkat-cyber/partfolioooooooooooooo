import type { ExperienceItem } from "../data/portfolio";
import { Badge } from "./ui";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-white/10">
      {items.map((it) => (
        <li key={`${it.period}-${it.company}`} className="relative">
          <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-indigo-500 bg-white dark:bg-slate-950" />

          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {it.role}
              </h3>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
                {it.company}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {it.period}
              </p>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-200">
              {it.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {it.tech.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
