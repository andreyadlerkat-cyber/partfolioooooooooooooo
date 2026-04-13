import type { AnchorHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="space-y-3">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-pretty text-sm text-slate-600 sm:text-base dark:text-slate-300">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function Badge({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:shadow-none",
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

export function ButtonLink({
  className,
  variant = "primary",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const styles =
    variant === "primary"
      ? "border-indigo-600 bg-indigo-600 text-white hover:bg-indigo-500 hover:border-indigo-500 focus-visible:ring-indigo-500 dark:border-indigo-500 dark:bg-indigo-500"
      : variant === "secondary"
        ? "border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus-visible:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:hover:bg-white/10"
        : "border-transparent bg-transparent text-slate-900 hover:bg-slate-100 focus-visible:ring-indigo-500 dark:text-white dark:hover:bg-white/10";

  return (
    <a
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950",
        styles,
        className
      )}
      {...props}
    />
  );
}
