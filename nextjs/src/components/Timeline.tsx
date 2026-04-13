import type { ExperienceItem } from "@/data/portfolio";
import { Badge } from "@/components/ui";

export function Timeline({ items }: { items: ExperienceItem[] }) {
  return (
    <ol className="relative space-y-6 border-l border-slate-200 pl-6 dark:border-white/10">
      {items.map((it) => (
        <li key={`${it.company}:${it.period}`} className="relative">
          <span className="absolute -left-[9px] top-2 h-4 w-4 rounded-full border border-slate-200 bg-white shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-slate-950 dark:shadow-none" />
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {it.role}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {it.company}
              </p>
              <Badge className="bg-slate-50 text-slate-600 dark:bg-white/10 dark:text-slate-200">
                {it.period}
              </Badge>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              {it.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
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
