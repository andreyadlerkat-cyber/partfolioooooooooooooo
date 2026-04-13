import "./globals.css";
import type { Metadata } from "next";

const title = "Персональное портфолио разработчика";
const description =
  "Персональное портфолио (визитная карточка) разработчика: навыки, опыт, проекты и контакты.";

export const metadata: Metadata = {
  title,
  description,
  applicationName: title,
  authors: [{ name: "Имя Фамилия" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  metadataBase: new URL("https://example.com"),
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var theme = stored ? stored : (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#4f46e5" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-white">
        {children}
      </body>
    </html>
  );
}
