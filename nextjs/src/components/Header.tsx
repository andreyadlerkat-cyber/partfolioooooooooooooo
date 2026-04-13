"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Container, ButtonLink } from "@/components/ui";
import { IconMenu, IconMoon, IconSun, IconX } from "@/components/icons";

type NavItem = { id: string; label: string };

export function Header({
  name,
  items,
  activeId,
  theme,
  onToggleTheme,
}: {
  name: string;
  items: NavItem[];
  activeId: string;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const NavLinks = ({ onClick }: { onClick?: () => void }) => (
    <ul className="flex flex-col gap-2 md:flex-row md:items-center md:gap-1">
      {items.map((it) => {
        const isActive = it.id === activeId;
        return (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              onClick={onClick}
              className={cn(
                "inline-flex items-center rounded-xl px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white hover:bg-slate-100 dark:focus-visible:ring-offset-slate-950 dark:hover:bg-white/10",
                isActive
                  ? "text-slate-900 dark:text-white"
                  : "text-slate-600 dark:text-slate-300"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {it.label}
            </a>
          </li>
        );
      })}
    </ul>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/70 backdrop-blur dark:border-white/10 dark:bg-slate-950/50">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg focus:outline-none dark:focus:bg-slate-900 dark:focus:text-white"
      >
        Перейти к содержимому
      </a>

      <Container className="flex h-16 items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <a
            href="#home"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-sm shadow-indigo-600/20"
            aria-label="На главную"
          >
            {name
              .split(" ")
              .slice(0, 2)
              .map((p) => p[0])
              .join("")
              .toUpperCase()}
          </a>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
              {name}
            </p>
            <p className="truncate text-xs text-slate-600 dark:text-slate-300">
              Портфолио · визитная карточка
            </p>
          </div>
        </div>

        <nav className="hidden md:block" aria-label="Навигация">
          <NavLinks />
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:ring-offset-slate-950"
            aria-label={
              theme === "dark"
                ? "Включить светлую тему"
                : "Включить тёмную тему"
            }
          >
            {theme === "dark" ? (
              <IconSun className="h-5 w-5" />
            ) : (
              <IconMoon className="h-5 w-5" />
            )}
          </button>

          <ButtonLink
            href="#contact"
            variant="primary"
            className="hidden md:inline-flex"
          >
            Связаться
          </ButtonLink>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white md:hidden dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:ring-offset-slate-950"
            aria-label="Открыть меню"
            aria-haspopup="dialog"
            aria-expanded={open}
          >
            <IconMenu className="h-5 w-5" />
          </button>
        </div>
      </Container>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="absolute right-3 top-3 w-[min(92vw,420px)] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-slate-950"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Меню
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-slate-200 dark:hover:bg-white/10 dark:focus-visible:ring-offset-slate-950"
                aria-label="Закрыть меню"
              >
                <IconX className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-3">
              <NavLinks onClick={() => setOpen(false)} />
            </div>

            <div className="mt-4 flex gap-2">
              <ButtonLink
                href="#contact"
                variant="primary"
                className="flex-1"
                onClick={() => setOpen(false)}
              >
                Связаться
              </ButtonLink>
              <ButtonLink
                href="#projects"
                variant="ghost"
                className="flex-1"
                onClick={() => setOpen(false)}
              >
                Проекты
              </ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
