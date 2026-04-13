import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { cn } from "../utils/cn";

function FieldLabel({ id, children }: { id: string; children: ReactNode }) {
  return (
    <label
      htmlFor={id}
      className="text-sm font-medium text-slate-800 dark:text-slate-200"
    >
      {children}
    </label>
  );
}

export function ContactForm({ toEmail }: { toEmail: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Honeypot (если заполнено — считаем спамом)
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<
    "idle" | "error" | "ready" | "spam" | "sent"
  >("idle");

  const errors = useMemo(() => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Укажите имя";
    if (!email.trim()) e.email = "Укажите email";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Проверьте email";
    if (!message.trim()) e.message = "Введите сообщение";
    return e;
  }, [name, email, message]);

  function onSubmit(e: FormEvent) {
    e.preventDefault();

    if (website.trim()) {
      setStatus("spam");
      return;
    }

    if (Object.keys(errors).length) {
      setStatus("error");
      return;
    }

    setStatus("ready");

    const subject = `Портфолио: сообщение от ${name}`;
    const body = `Имя: ${name}\nEmail: ${email}\n\nСообщение:\n${message}`;

    const href = `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setStatus("sent");
  }

  const inputBase =
    "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm shadow-slate-200/40 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white dark:shadow-none dark:placeholder:text-slate-400";

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1">
          <FieldLabel id="name">Имя</FieldLabel>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={cn(inputBase, errors.name && status === "error" && "border-red-500")}
            placeholder="Как к вам обращаться"
          />
          {status === "error" && errors.name ? (
            <p className="text-xs text-red-600">{errors.name}</p>
          ) : null}
        </div>

        <div className="space-y-1">
          <FieldLabel id="email">Email</FieldLabel>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={cn(inputBase, errors.email && status === "error" && "border-red-500")}
            placeholder="name@company.com"
          />
          {status === "error" && errors.email ? (
            <p className="text-xs text-red-600">{errors.email}</p>
          ) : null}
        </div>
      </div>

      {/* Honeypot: скрыто от пользователей */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="space-y-1">
        <FieldLabel id="message">Сообщение</FieldLabel>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(
            inputBase,
            "resize-y",
            errors.message && status === "error" && "border-red-500"
          )}
          placeholder="Коротко опишите задачу/вакансию и контакты"
        />
        {status === "error" && errors.message ? (
          <p className="text-xs text-red-600">{errors.message}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-950"
        >
          Отправить
        </button>

        {status === "spam" ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Спасибо! Сообщение принято.
          </p>
        ) : null}
        {status === "sent" ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Открылся почтовый клиент — отправьте письмо.
          </p>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Форма работает без сервера: мы откроем ваш почтовый клиент (mailto). Для
        продакшена можно подключить API (например, Formspree, Resend, Telegram bot).
      </p>
    </form>
  );
}
