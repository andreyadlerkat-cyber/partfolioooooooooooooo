"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { portfolio } from "@/data/portfolio";
import { Header } from "@/components/Header";
import { Container, SectionHeading, Badge, ButtonLink } from "@/components/ui";
import { SocialLinks } from "@/components/SocialLinks";
import { Timeline } from "@/components/Timeline";
import { ProjectCard } from "@/components/ProjectCard";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { useActiveSection } from "@/hooks/useActiveSection";

export function PortfolioApp() {
  const { theme, toggle } = useTheme();

  const navItems = useMemo(
    () => [
      { id: "home", label: "Главная" },
      { id: "about", label: "Обо мне" },
      { id: "skills", label: "Навыки" },
      { id: "experience", label: "Опыт" },
      { id: "projects", label: "Проекты" },
      { id: "contact", label: "Контакты" },
    ],
    []
  );

  const activeId = useActiveSection(navItems.map((n) => n.id));

  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 600);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <Header
        name={portfolio.person.name}
        items={navItems}
        activeId={activeId}
        theme={theme}
        onToggleTheme={toggle}
      />

      <main id="content">
        {/* HERO */}
        <section id="home" className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-400/20 via-violet-400/20 to-cyan-400/20 blur-3xl" />
            <div className="absolute -bottom-24 left-1/2 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-400/15 via-indigo-400/15 to-emerald-400/15 blur-3xl" />
          </div>

          <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200">
                  {portfolio.person.availability}
                </Badge>
                <Badge>{portfolio.person.location}</Badge>
              </div>

              <div className="space-y-3">
                <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
                  {portfolio.person.name}
                </h1>
                <p className="text-pretty text-lg text-slate-700 dark:text-slate-200">
                  {portfolio.person.title}
                </p>
                <p className="max-w-2xl text-pretty text-slate-600 dark:text-slate-300">
                  {portfolio.person.tagline}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <ButtonLink href="#projects" variant="primary">
                  Смотреть проекты
                </ButtonLink>
                <ButtonLink href="#contact" variant="secondary">
                  Написать
                </ButtonLink>
                <ButtonLink
                  href={`mailto:${portfolio.person.email}`}
                  variant="ghost"
                >
                  {portfolio.person.email}
                </ButtonLink>
              </div>

              <SocialLinks links={portfolio.socials} className="pt-2" />
            </div>

            <div className="flex items-center justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-indigo-500/15 via-violet-500/15 to-cyan-500/15 blur-xl" />
                <div className="relative h-56 w-56 overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-sm shadow-slate-200/50 sm:h-72 sm:w-72 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
                  <Image
                    src="/images/avatar.png"
                    alt="Аватар"
                    fill
                    priority
                    sizes="(max-width: 1024px) 288px, 288px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-14 sm:py-16">
          <Container className="space-y-10">
            <SectionHeading
              eyebrow="Коротко"
              title="Обо мне"
              description="Немного о том, как я подхожу к разработке и что считаю важным в продукте."
            />

            <div className="grid gap-10 lg:grid-cols-2">
              <div className="space-y-4">
                {portfolio.about.summary.map((p) => (
                  <p
                    key={p}
                    className="text-pretty text-slate-700 dark:text-slate-200"
                  >
                    {p}
                  </p>
                ))}

                <div className="flex flex-wrap gap-2 pt-2">
                  {["Качество", "Доступность", "Производительность", "Командная работа"].map(
                    (x) => (
                      <Badge key={x}>{x}</Badge>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Чем могу помочь
                </h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {portfolio.about.bullets.map((b) => (
                    <li key={b} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                      <span className="text-pretty">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Container>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-14 sm:py-16">
          <Container className="space-y-10">
            <SectionHeading
              eyebrow="Стек"
              title="Навыки"
              description="Технологии и практики, которые использую в работе."
            />

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Основное
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {portfolio.skills.primary.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Инструменты
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {portfolio.skills.tooling.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Практики
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {portfolio.skills.practices.map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="py-14 sm:py-16">
          <Container className="space-y-10">
            <SectionHeading
              eyebrow="Резюме"
              title="Опыт"
              description="Короткая выжимка: роли, зоны ответственности и технологии."
            />
            <Timeline items={portfolio.experience} />
          </Container>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-14 sm:py-16">
          <Container className="space-y-10">
            <SectionHeading
              eyebrow="Портфолио"
              title="Проекты"
              description="Подборка работ. Замените ссылки и описания на реальные — структура уже готова."
            />

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {portfolio.projects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </Container>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-14 sm:py-16">
          <Container className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Связь"
                title="Контакты"
                description={portfolio.contact.pitch}
              />

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  Прямые контакты
                </h3>
                <dl className="mt-4 space-y-3">
                  {portfolio.contact.direct.map((c) => (
                    <div key={c.label} className="flex flex-col gap-1">
                      <dt className="text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        {c.label}
                      </dt>
                      <dd>
                        <a
                          href={c.href}
                          target={c.href.startsWith("http") ? "_blank" : undefined}
                          rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                          className="text-sm font-semibold text-slate-900 underline-offset-4 hover:underline dark:text-white"
                        >
                          {c.value}
                        </a>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Социальные сети
                </p>
                <SocialLinks links={portfolio.socials} />
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 dark:border-white/10 dark:bg-white/5 dark:shadow-none">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Написать сообщение
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                Укажите контакты и кратко опишите задачу.
              </p>
              <div className="mt-6">
                <ContactForm toEmail={portfolio.person.email} />
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer name={portfolio.person.name} />

      {showTop ? (
        <a
          href="#home"
          className="fixed bottom-5 right-5 inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg backdrop-blur transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:border-white/10 dark:bg-slate-950/60 dark:text-white dark:hover:bg-slate-950 dark:focus-visible:ring-offset-slate-950"
          aria-label="Наверх"
        >
          ↑ Наверх
        </a>
      ) : null}
    </div>
  );
}
