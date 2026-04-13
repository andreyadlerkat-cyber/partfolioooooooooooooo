# Next.js версия портфолио (для деплоя на GitHub Pages)

В корне репозитория находится рабочая версия портфолио на Vite.

Эта папка (`/nextjs`) содержит эквивалентный вариант на **Next.js** со статическим экспортом (`output: 'export'`) — то есть без сервера, подходит для **GitHub Pages**.

## Локальный запуск

```bash
cd nextjs
npm i
npm run dev
```

## Сборка (static export)

```bash
cd nextjs
npm run build
```

Результат будет в папке `nextjs/out`.

## Контент

Основные данные редактируются в `nextjs/src/data/portfolio.ts`.

## Деплой на GitHub Pages

В репозитории добавлен workflow: `.github/workflows/deploy-nextjs-pages.yml`.

1) В настройках репозитория GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**
2) Запушьте изменения в `main` — GitHub Actions соберёт Next.js и опубликует `out/`.

Workflow автоматически выставляет `basePath` для project pages (`/repo-name`) и оставляет пустым для `username.github.io`.
