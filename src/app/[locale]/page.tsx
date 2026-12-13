import { Suspense } from "react"
import type { Metadata } from "next"
import { HomeLanding } from "@/components/lab/home-landing"
import { getLessons } from "@/data/lessons"
import { getDictionary, t } from "@/i18n/get-dictionary"
import { isLocale, type Locale } from "@/i18n/config"
import { homeJsonLd, homePageMetadata } from "@/lib/seo"
import { lessonPath } from "@/lib/routes"
import { notFound } from "next/navigation"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: raw } = await params
  if (!isLocale(raw)) return {}
  return homePageMetadata(raw)
}

export default function HomePage({ params }: Props) {
  return (
    <Suspense fallback={<HomeShellFallback />}>
      <HomeBody params={params} />
    </Suspense>
  )
}

async function HomeBody({ params }: Props) {
  const { locale: raw } = await params
  if (!isLocale(raw)) notFound()
  const locale = raw as Locale
  const lessons = getLessons(locale)
  const dict = getDictionary(locale)
  const jsonLd = homeJsonLd(locale)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <noscript>
        <main className="mx-auto max-w-3xl px-5 py-12 text-[#0f1a16]">
          <h1>{dict.noscript.title}</h1>
          <p>{t(dict.noscript.body, { count: lessons.length })}</p>
          <ol>
            {lessons.map((lesson) => (
              <li key={lesson.id}>
                <a href={lessonPath(lesson, locale)}>
                  {lesson.order}. {lesson.title}
                </a>
                — {lesson.description}
              </li>
            ))}
          </ol>
        </main>
      </noscript>

      <HomeLanding firstLessonId={lessons[0].id} locale={locale} />
    </>
  )
}

function HomeShellFallback() {
  return (
    <div className="landing landing-studio min-h-dvh" aria-busy="true" aria-label="Loading">
      <section className="relative isolate min-h-dvh overflow-hidden bg-[#0a0c0e]">
        <div className="absolute inset-0 bg-[#0a0c0e]" aria-hidden />
        <div className="landing-studio-veil-3d pointer-events-none absolute inset-0 z-10" aria-hidden />
        <div className="landing-studio-glow pointer-events-none absolute inset-0 z-10" aria-hidden />
        <div className="landing-studio-grain pointer-events-none absolute inset-0 z-10 opacity-[0.18]" aria-hidden />

        <div className="relative z-20 flex min-h-dvh flex-col">
          <header className="flex items-center justify-between gap-4 px-5 pt-5 md:px-8 md:pt-7">
            <div className="h-3 w-28 rounded bg-white/20" aria-hidden />
            <div
              className="h-9 w-40 rounded-full border border-white/10 bg-black/40"
              aria-hidden
            />
          </header>

          <div className="mt-auto flex max-w-xl flex-col px-5 pb-6 pt-10 md:px-8 md:pb-8">
            <div className="h-3 w-36 rounded bg-white/15" aria-hidden />
            <div className="mt-4 h-14 w-[min(100%,18rem)] rounded-lg bg-white/20 sm:h-16 sm:w-[22rem]" aria-hidden />
            <div className="mt-4 h-4 w-[min(100%,20rem)] rounded bg-white/12" aria-hidden />
            <div className="mt-2 h-3.5 w-[min(100%,16rem)] rounded bg-white/10" aria-hidden />
            <div className="mt-6 h-12 w-48 rounded-full bg-white/85" aria-hidden />
          </div>

          <div className="flex justify-center pb-5 md:pb-7">
            <div className="h-10 w-24 rounded bg-white/10" aria-hidden />
          </div>
        </div>
      </section>
    </div>
  )
}
