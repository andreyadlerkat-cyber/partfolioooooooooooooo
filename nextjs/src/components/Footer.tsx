import { Container } from "@/components/ui";

export function Footer({ name }: { name: string }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200/70 py-10 dark:border-white/10">
      <Container className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          © {year} {name}. Все права защищены.
        </p>
        <nav aria-label="Быстрые ссылки" className="flex flex-wrap gap-3">
          {[
            ["Обо мне", "#about"],
            ["Навыки", "#skills"],
            ["Проекты", "#projects"],
            ["Контакты", "#contact"],
          ].map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-semibold text-slate-700 underline-offset-4 hover:underline dark:text-slate-200"
            >
              {label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
