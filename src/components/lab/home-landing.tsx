"use client"

import dynamic from "next/dynamic"
import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, MousePointer2 } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useSceneLoadingLock } from "@/components/lab/scene-loading"
import { getLessons } from "@/data/lessons"
import type { Locale } from "@/i18n/config"
import { useI18n } from "@/i18n/provider"
import { lessonPath } from "@/lib/routes"
import { useProgressStore } from "@/lib/store"

const HomeSceneCanvas = dynamic(
  () =>
    import("@/components/lab/home-scene-canvas").then((m) => m.HomeSceneCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="absolute inset-0 bg-[#0a0c0e]" aria-hidden />
    ),
  }
)

export function HomeLanding({
  firstLessonId,
  locale: localeProp,
}: {
  firstLessonId: string
  locale: Locale
}) {
  const { locale, dict, t } = useI18n()
  const lessons = getLessons(localeProp ?? locale)
  const completed = useProgressStore((s) => s.completedLessons)
  const [hydrated, setHydrated] = useState(false)
  const [hero3d, setHero3d] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [partHint, setPartHint] = useState<string | null>(null)
  const [activeLesson, setActiveLesson] = useState(0)

  useSceneLoadingLock(!sceneReady, dict.landing.loadingScene)

  useEffect(() => setHydrated(true), [])

  useEffect(() => {
    let cancelled = false
    const run = () => {
      if (!cancelled) setHero3d(true)
    }
    let idleId: number | undefined
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(run, { timeout: 900 })
    } else {
      timeoutId = setTimeout(run, 280)
    }
    return () => {
      cancelled = true
      if (idleId !== undefined) window.cancelIdleCallback(idleId)
      if (timeoutId !== undefined) clearTimeout(timeoutId)
    }
  }, [])

  const next = lessons.find((l) => !completed.includes(l.id)) ?? lessons[0]
  const startHref = lessonPath(hydrated ? next : firstLessonId, locale)
  const doneCount = hydrated ? completed.length : 0
  const startLabel =
    hydrated && completed.length > 0
      ? t(dict.landing.continueWith, { title: next.shortTitle })
      : dict.landing.startFirst
  const featured = lessons[activeLesson] ?? lessons[0]
  const steps = dict.landing.steps

  return (
    <div className="landing landing-studio min-h-dvh">
      {/* ── Hero: Three.js full-bleed + studio brand ── */}
      <section className="relative isolate min-h-dvh overflow-hidden bg-[#0a0c0e]">
        <div className="absolute inset-0 z-0">
          {hero3d ? (
            <HomeSceneCanvas
              background="#0a0c0e"
              cameraPosition={[5.6, 3.9, 5.4]}
              exploded
              onReady={() => setSceneReady(true)}
              onPartInfo={(text) => setPartHint(text)}
            />
          ) : (
            <div className="absolute inset-0 bg-[#0a0c0e]" aria-hidden />
          )}
        </div>

        {/* Studio mood — magenta rim + soft vignette; 3D stays visible */}
        <div className="landing-studio-veil-3d pointer-events-none absolute inset-0 z-10" aria-hidden />
        <div className="landing-studio-glow pointer-events-none absolute inset-0 z-10" aria-hidden />
        <div className="landing-studio-grain pointer-events-none absolute inset-0 z-10 opacity-[0.18]" aria-hidden />

        {/* Chrome: pass clicks to R3F except interactive UI */}
        <div className="pointer-events-none relative z-20 flex min-h-dvh flex-col">
          <header className="pointer-events-auto flex items-center justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7">
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.28em] text-white/45">
              {dict.landing.brandMark}
            </p>
            <nav
              aria-label={dict.nav.home}
              className="flex items-center gap-0.5 rounded-full border border-white/10 bg-black/40 px-1 py-1 text-[13px] font-semibold text-white/80 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md sm:gap-1"
            >
              <a
                href="#ako"
                className="hidden rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white sm:inline"
              >
                {dict.nav.how}
              </a>
              <a
                href="#lessons"
                className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white"
              >
                {dict.nav.lessons}
              </a>
              <LanguageSwitcher compact />
              <ThemeToggle />
            </nav>
          </header>

          <div className="pointer-events-auto mt-auto flex max-w-xl flex-col px-5 pb-6 pt-10 md:px-8 md:pb-8">
            <p className="landing-reveal font-mono text-[11px] font-bold uppercase tracking-[0.42em] text-[#ffb4a8]/85">
              {dict.landing.studioLabel}
            </p>

            <h1 className="landing-reveal landing-d1 mt-4 font-heading text-[clamp(2.6rem,7vw,5.2rem)] font-extrabold leading-[0.88] tracking-[-0.05em] text-white">
              {dict.landing.headline}{" "}
              <span className="text-[#2dd4bf]">101</span>
            </h1>

            <p className="landing-reveal landing-d1 mt-4 max-w-[30ch] text-[15px] leading-relaxed text-white/70 sm:text-[16px]">
              {dict.landing.subhead}
            </p>
            <p className="landing-reveal landing-d1 mt-2 max-w-[34ch] text-[13px] leading-relaxed text-white/45">
              {t(dict.landing.lead, { count: lessons.length })}
            </p>

            <div className="landing-reveal landing-d2 mt-6 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href={startHref} className="landing-cta landing-cta-studio group">
                {startLabel}
                <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
              </Link>
              <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-black/45 px-3 py-1.5 text-[12px] font-semibold text-white/65 backdrop-blur-sm">
                <MousePointer2 className="size-3.5 text-[#2dd4bf]" />
                {partHint ?? dict.landing.clickHint}
              </p>
              {doneCount > 0 && (
                <p className="rounded-full border border-[#2dd4bf]/25 bg-[#2dd4bf]/10 px-3 py-1.5 font-mono text-[12px] font-bold text-[#2dd4bf]">
                  {t(dict.landing.doneCount, {
                    done: doneCount,
                    total: lessons.length,
                  })}
                </p>
              )}
            </div>
          </div>

          <div className="pointer-events-auto flex justify-center pb-5 md:pb-7">
            <a href="#ako" className="landing-scroll landing-scroll-studio">
              <span>{dict.landing.scrollHint}</span>
              <span className="landing-scroll-bar" aria-hidden />
            </a>
          </div>
        </div>
      </section>

      <section
        id="ako"
        className="scroll-mt-4 border-t border-white/8 bg-[var(--land-panel)] px-5 py-20 md:px-8"
      >
        <div className="mx-auto max-w-5xl">
          <p className="font-heading text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--land-accent)]">
            {dict.landing.howEyebrow}
          </p>
          <h2 className="mt-2 max-w-[16ch] font-heading text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em] text-[var(--land-ink)]">
            {dict.landing.howLead}
          </h2>

          <ol className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n} className="landing-step relative">
                <span className="font-mono text-[13px] font-semibold text-[var(--land-accent)]">
                  {step.n}
                </span>
                <h3 className="mt-2 font-heading text-[1.15rem] font-bold tracking-[-0.02em] text-[var(--land-ink)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--land-muted)]">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/8 bg-[var(--land-deep)] px-5 py-16 text-[var(--land-deep-ink)] md:px-8 md:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="font-heading text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--land-accent)]">
              {dict.landing.previewEyebrow}
            </p>
            <h2 className="mt-2 font-heading text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight tracking-[-0.03em]">
              {dict.landing.previewTitle}
            </h2>
            <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-[var(--land-deep-muted)]">
              {dict.landing.previewLead}
            </p>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {lessons.map((lesson, i) => {
                const done = hydrated && completed.includes(lesson.id)
                const on = i === activeLesson
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onMouseEnter={() => setActiveLesson(i)}
                    onFocus={() => setActiveLesson(i)}
                    onClick={() => setActiveLesson(i)}
                    aria-pressed={on}
                    className={`flex size-9 items-center justify-center rounded-lg font-mono text-[12px] font-bold transition ${
                      on
                        ? "bg-[var(--land-accent)] text-[#042f2e] shadow-[2px_2px_0_rgba(0,0,0,0.35)]"
                        : done
                          ? "bg-[var(--land-accent)]/20 text-[var(--land-accent)]"
                          : "bg-white/5 text-[var(--land-deep-muted)] hover:bg-white/10 hover:text-[var(--land-deep-ink)]"
                    }`}
                    title={lesson.title}
                  >
                    {lesson.order}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            className="relative overflow-hidden rounded-2xl border border-white/10 p-6 transition-[box-shadow] duration-300"
            style={{
              background: `linear-gradient(145deg, ${featured.accent}22, transparent 55%), var(--land-deep-panel)`,
              boxShadow: `0 0 0 1px ${featured.accent}33, 0 18px 40px rgba(0,0,0,0.25)`,
            }}
          >
            <p className="font-mono text-[12px] font-bold text-[var(--land-accent)]">
              {String(featured.order).padStart(2, "0")} · {featured.badge}
            </p>
            <h3 className="mt-3 font-heading text-[1.65rem] font-bold tracking-[-0.02em]">
              {featured.title}
            </h3>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--land-deep-muted)]">
              {featured.description}
            </p>
            <p className="mt-4 text-[13px] font-medium text-[var(--land-deep-ink)]/85">
              {dict.lesson.task}: {featured.task}
            </p>
            <Link
              href={lessonPath(featured, locale)}
              className="landing-cta landing-cta-invert mt-6 inline-flex"
            >
              {dict.landing.openLesson}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="lessons"
        className="scroll-mt-4 border-t border-white/8 bg-[var(--land-deep)] px-5 py-16 text-[var(--land-deep-ink)] md:px-8 md:py-20"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-heading text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--land-accent)]">
                {dict.landing.syllabusEyebrow}
              </p>
              <h2 className="mt-2 font-heading text-[clamp(1.85rem,4vw,2.75rem)] font-bold leading-[0.95] tracking-[-0.03em]">
                {t(dict.landing.lessonsLead, { count: lessons.length })}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="font-mono text-[12px] font-semibold text-[var(--land-accent)]">
                {t(dict.landing.doneCount, {
                  done: doneCount,
                  total: lessons.length,
                })}
              </p>
              <Link href={startHref} className="landing-cta landing-cta-invert">
                {startLabel}
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>

          <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {lessons.map((lesson, i) => {
              const done = hydrated && completed.includes(lesson.id)
              return (
                <li key={lesson.id} className="bg-[var(--land-deep-panel)]">
                  <Link
                    href={lessonPath(lesson, locale)}
                    prefetch={i < 3}
                    onMouseEnter={() => setActiveLesson(i)}
                    className="landing-lesson group relative flex h-full min-h-[6rem] flex-col justify-between gap-3 p-4"
                  >
                    <span
                      className="absolute inset-y-0 left-0 w-1 opacity-90 transition group-hover:w-1.5"
                      style={{ background: lesson.accent }}
                      aria-hidden
                    />
                    <div className="flex items-start justify-between gap-2 pl-2.5">
                      <span className="font-mono text-[11px] font-bold text-[var(--land-accent)]">
                        {String(lesson.order).padStart(2, "0")}
                      </span>
                      {done ? (
                        <span className="rounded-full bg-[var(--land-accent)]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[var(--land-accent)]">
                          {dict.landing.doneBadge}
                        </span>
                      ) : (
                        <ArrowUpRight className="size-3.5 text-white/25 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--land-accent)]" />
                      )}
                    </div>
                    <div className="pl-2.5">
                      <p className="font-heading text-[16px] font-bold leading-snug tracking-[-0.02em]">
                        {lesson.shortTitle}
                      </p>
                      <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-[var(--land-deep-muted)]">
                        {lesson.description}
                      </p>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-white/8 bg-[#101418] px-5 py-20 text-[#eef3f1] md:px-8">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(ellipse 70% 80% at 80% 20%, rgba(255, 92, 69, 0.32), transparent 55%), radial-gradient(ellipse 50% 60% at 10% 90%, rgba(45, 212, 191, 0.18), transparent 50%)",
          }}
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-3xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-heading text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[0.95] tracking-[-0.03em]">
              {dict.landing.ctaTitle}
              <br />
              {dict.landing.ctaTitleLine2}
            </h2>
            <p className="mt-4 max-w-[36ch] text-[15px] leading-relaxed text-white/70">
              {t(dict.landing.ctaBody, { task: lessons[0].task })}
            </p>
          </div>
          <Link href={startHref} className="landing-cta landing-cta-studio shrink-0">
            {startLabel}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <footer
        id="koniec"
        className="flex flex-wrap items-center justify-between gap-4 bg-[#0a0c0e] px-5 py-8 text-[13px] text-white/40 md:px-8"
      >
        <p>{t(dict.landing.footer, { count: lessons.length })}</p>
        <Link
          href={startHref}
          className="font-semibold text-[#2dd4bf] hover:underline"
        >
          {startLabel}
        </Link>
      </footer>
    </div>
  )
}
