import Link from "next/link";
import { COURSE } from "@/lib/course";
import { SiteHeader } from "./components/SiteHeader";
import { SiteFooter } from "./components/SiteFooter";

export const dynamic = "force-static";

export default function Home() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://pranaflow.in";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: COURSE.title,
        description: COURSE.subtitle,
        inLanguage: "en",
        educationalLevel: COURSE.level,
        timeRequired: "PT225M",
        provider: {
          "@type": "Organization",
          name: COURSE.brandName,
          url: siteUrl,
          logo: `${siteUrl}/logo.svg`,
        },
        instructor: {
          "@type": "Person",
          name: COURSE.instructor.name,
          description: COURSE.instructor.credentials,
        },
        offers: {
          "@type": "Offer",
          price: COURSE.priceInr,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${siteUrl}/checkout`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: COURSE.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="border-b border-stone-200/70 bg-gradient-to-b from-emerald-50/70 via-stone-50 to-stone-50">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 md:items-center md:py-20">
            <div className="md:col-span-7">
              <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-900">
                Guided Online Session · {COURSE.level}
              </span>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
                {COURSE.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-stone-600">{COURSE.subtitle}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/checkout"
                  className="inline-flex items-center justify-center rounded-full bg-emerald-800 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-900"
                >
                  Buy Now · ₹{COURSE.priceInr}
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3.5 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
                >
                  Already enrolled? Watch
                </Link>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-stone-600">
                <span>✓ {COURSE.totalDays} days · {COURSE.sessionLength}</span>
                <span>✓ {COURSE.accessDays}-day unlimited access</span>
                <span>✓ Guided in {COURSE.language}</span>
                <span>✓ UPI, Cards &amp; Netbanking</span>
              </div>
            </div>

            {/* Course Summary Card */}
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-950">
                  <img
                    src="/images/hero-yoga.jpg"
                    alt="Guided yoga for stress relief practice in a sunlit room"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <p className="text-[11px] font-semibold tracking-wider text-emerald-200 uppercase">
                      5-Day Guided Program
                    </p>
                    <p className="mt-1 text-xl font-semibold">{COURSE.title}</p>
                    <p className="mt-0.5 text-xs text-emerald-100/90">
                      5 Sessions · 45 Mins/Day · Stress Relief
                    </p>
                  </div>
                </div>
                <div className="space-y-4 p-6">
                  <div className="flex items-baseline justify-between border-b border-stone-100 pb-4">
                    <span className="text-sm text-stone-600">One-time payment</span>
                    <span className="text-3xl font-semibold text-stone-900">
                      ₹{COURSE.priceInr}
                    </span>
                  </div>
                  <dl className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <dt className="text-xs text-stone-500">Duration</dt>
                      <dd className="font-medium text-stone-900">{COURSE.duration}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Access Validity</dt>
                      <dd className="font-medium text-stone-900">{COURSE.accessDays} Days</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Difficulty</dt>
                      <dd className="font-medium text-stone-900">{COURSE.level}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-stone-500">Language</dt>
                      <dd className="font-medium text-stone-900">{COURSE.language}</dd>
                    </div>
                  </dl>
                  <Link
                    href="/checkout"
                    className="block w-full rounded-xl bg-emerald-800 py-3 text-center text-sm font-semibold text-white transition hover:bg-emerald-900"
                  >
                    Get Instant Access
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                <img
                  src="/images/benefits-calm.jpg"
                  alt="Gentle neck and shoulder stretch at home after work"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="md:col-span-7">
              <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
                Designed for busy, stressed minds
              </h2>
              <p className="mt-2 text-stone-600">
                No complicated poses or hour-long workouts. Just a calm, practical session you can
                follow after work or whenever you need to reset.
              </p>
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {COURSE.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 rounded-xl border border-stone-200 bg-white p-4"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                      ✓
                    </span>
                    <p className="text-sm leading-relaxed text-stone-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Curriculum / Session Breakdown */}
        <section id="curriculum" className="border-y border-stone-200/80 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
              5-Day Program Breakdown ({COURSE.sessionLength})
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {COURSE.modules.map((mod) => (
                <div
                  key={mod.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-stone-50"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-stone-200">
                    <img
                      src={mod.image}
                      alt={mod.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-emerald-950/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      {mod.time}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-semibold text-stone-900">{mod.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {mod.description}
                    </p>
                    <ul className="mt-4 space-y-1.5 border-t border-stone-200/80 pt-3.5 text-xs text-stone-600">
                      {mod.activities.map((act) => (
                        <li key={act.title} className="flex items-start justify-between gap-2">
                          <span className="text-stone-700">{act.title}</span>
                          <span className="shrink-0 font-medium text-emerald-800">{act.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              {/* 6th Grid Card: Program Summary & CTA */}
              <div className="flex flex-col justify-between rounded-xl border border-emerald-800 bg-emerald-900 p-6 text-white">
                <div>
                  <span className="inline-block rounded-full bg-emerald-800 px-3 py-1 text-[11px] font-semibold text-emerald-100">
                    Complete 5-Day Reset
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">
                    Practice at your own pace for {COURSE.accessDays} days
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-emerald-100/90">
                    Revisit any day or any 45-minute section whenever you need calm, focus, or
                    relief from desk tension.
                  </p>
                </div>
                <div className="mt-6 border-t border-emerald-800 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-emerald-200">One-time payment</span>
                    <span className="text-2xl font-semibold">₹{COURSE.priceInr}</span>
                  </div>
                  <Link
                    href="/checkout"
                    className="mt-4 block w-full rounded-xl bg-white py-2.5 text-center text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
                  >
                    Enroll Now →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Instructor */}
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-6 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
            <img
              src="/images/instructor.jpg"
              alt={`${COURSE.instructor.name} — Yoga Instructor`}
              className="h-28 w-28 shrink-0 rounded-2xl object-cover shadow-sm sm:h-36 sm:w-36"
            />
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-800 uppercase">
                Your Instructor
              </p>
              <h2 className="mt-1.5 text-2xl font-semibold text-stone-900">
                {COURSE.instructor.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-stone-500">
                {COURSE.instructor.credentials}
              </p>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-600">
                {COURSE.instructor.bio}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-stone-200/80 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-stone-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-8 space-y-3">
              {COURSE.faqs.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  className="group rounded-xl border border-stone-200 bg-stone-50 p-5"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-stone-900">
                    <span>{item.q}</span>
                    <span className="text-stone-400 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600">{item.a}</p>
                </details>
              ))}
            </div>

            <div className="relative mt-12 overflow-hidden rounded-2xl bg-emerald-950 p-8 text-white">
              <img
                src="/images/breathwork-focus.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-25"
              />
              <div className="relative z-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
                <div>
                  <h3 className="text-xl font-semibold">Ready to unwind?</h3>
                  <p className="mt-1 text-sm text-emerald-100">
                    Start your {COURSE.duration} {COURSE.title} practice today for ₹{COURSE.priceInr}.
                  </p>
                </div>
                <Link
                  href="/checkout"
                  className="shrink-0 rounded-full bg-white px-6 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
                >
                  Enroll Now · ₹{COURSE.priceInr}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="pb-16 sm:pb-0">
        <SiteFooter />
      </div>

      {/* Sticky Mobile Enroll Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-4 py-3 backdrop-blur sm:hidden">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-stone-900">{COURSE.title}</p>
            <p className="text-[11px] text-stone-500">
              {COURSE.duration} · {COURSE.accessDays}-day access
            </p>
          </div>
          <Link
            href="/checkout"
            className="shrink-0 rounded-full bg-emerald-800 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-900"
          >
            Enroll · ₹{COURSE.priceInr}
          </Link>
        </div>
      </div>
    </div>
  );
}
