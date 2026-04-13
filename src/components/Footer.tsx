import { Container } from "./ui";

export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t border-slate-200 bg-white/60 py-10 dark:border-white/10 dark:bg-slate-950/40">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            {name}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            {new Date().getFullYear()} · Сделано на React + Vite + Tailwind
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href="#projects"
            className="font-semibold text-slate-700 underline-offset-4 hover:underline dark:text-slate-200"
          >
            Проекты
          </a>
          <a
            href="#about"
            className="font-semibold text-slate-700 underline-offset-4 hover:underline dark:text-slate-200"
          >
            Обо мне
          </a>
          <a
            href="#contact"
            className="font-semibold text-slate-700 underline-offset-4 hover:underline dark:text-slate-200"
          >
            Контакты
          </a>
        </div>
      </Container>
    </footer>
  );
}
