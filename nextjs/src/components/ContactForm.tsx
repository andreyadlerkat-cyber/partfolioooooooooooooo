"use client";

import type { FormEvent } from "react";
import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-slate-900 dark:text-white">
        {label}
      </span>
      {children}
      {hint ? (
        <span className="block text-xs text-slate-500 dark:text-slate-400">
          {hint}
        </span>
      ) : null}
    </label>
  );
}

export function ContactForm({ toEmail }: { toEmail: string }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot
  const [error, setError] = useState<string | null>(null);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Сообщение с портфолио от ${name || "(без имени)"}`);
    const body = encodeURIComponent(
      `Имя: ${name}\nКонтакт: ${from}\n\nСообщение:\n${message}\n`
    );
    return `mailto:${encodeURIComponent(toEmail)}?subject=${subject}&body=${body}`;
  }, [name, from, message, toEmail]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();

    // honeypot
    if (company.trim().length > 0) return;

    if (!name.trim() || !from.trim() || !message.trim()) {
      setError("Пожалуйста, заполните имя, контакт и сообщение.");
      return;
    }

    setError(null);
    window.location.href = mailtoHref;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Имя">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            className={cn(
              "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm shadow-slate-200/50 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:shadow-none dark:placeholder:text-slate-500"
            )}
            placeholder="Иван"
          />
        </Field>

        <Field label="Как связаться" hint="Email / Telegram / телефон">
          <input
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            autoComplete="email"
            className={cn(
              "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm shadow-slate-200/50 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:shadow-none dark:placeholder:text-slate-500"
            )}
            placeholder="hello@domain.com"
          />
        </Field>
      </div>

      {/* honeypot */}
      <div className="hidden">
        <label>
          Company
          <input value={company} onChange={(e) => setCompany(e.target.value)} />
        </label>
      </div>

      <Field label="Сообщение">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className={cn(
            "w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm shadow-slate-200/50 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500 dark:border-white/10 dark:bg-white/5 dark:text-white dark:shadow-none dark:placeholder:text-slate-500"
          )}
          placeholder="Коротко опишите задачу, сроки, ссылки на материалы..."
        />
      </Field>

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-200">
          {error}
        </p>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl border border-indigo-600 bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:border-indigo-500 hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-indigo-500 dark:bg-indigo-500 dark:focus-visible:ring-offset-slate-950"
        >
          Отправить
        </button>
        <a
          href={mailtoHref}
          className="text-sm font-semibold text-slate-700 underline-offset-4 hover:underline dark:text-slate-200"
        >
          или открыть email
        </a>
      </div>
    </form>
  );
}
