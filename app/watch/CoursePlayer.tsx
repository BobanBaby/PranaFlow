"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { COURSE } from "@/lib/course";

const STORAGE_KEY = "pranaflow_completed_days_v1";

export function CoursePlayer() {
  const [activeDay, setActiveDay] = useState<number>(0);
  const [activeActivity, setActiveActivity] = useState<number | null>(null);
  const [completedDays, setCompletedDays] = useState<number[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCompletedDays(parsed.filter((n) => typeof n === "number"));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  function selectDay(index: number) {
    setActiveDay(index);
    setActiveActivity(null);
    setIsPlaying(false);
  }

  function selectActivity(activityIndex: number | null) {
    setActiveActivity(activityIndex);
    setIsPlaying(true);
  }

  function toggleComplete(index: number) {
    setCompletedDays((prev) => {
      const next = prev.includes(index)
        ? prev.filter((d) => d !== index)
        : [...prev, index].sort((a, b) => a - b);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  const currentModule = COURSE.modules[activeDay];
  const currentActivity =
    activeActivity !== null ? currentModule.activities[activeActivity] : null;
  const isCurrentCompleted = completedDays.includes(activeDay);
  const progressPercent = Math.round((completedDays.length / COURSE.modules.length) * 100);

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
      {/* Top Course Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-5">
        <div>
          <Link href="/" className="text-xs font-medium text-emerald-800 hover:underline">
            ← Back to Course Overview
          </Link>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            {COURSE.title}
          </h1>
          <p className="mt-0.5 text-sm text-stone-600">
            Guided by {COURSE.instructor.name} · {COURSE.duration}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs">
            <span className="text-stone-500">Progress: </span>
            <span className="font-semibold text-stone-900">
              {completedDays.length} / {COURSE.modules.length} days ({progressPercent}%)
            </span>
          </div>
          <span className="rounded-full bg-emerald-100 px-3.5 py-1.5 text-xs font-medium text-emerald-900">
            Access active · {COURSE.accessDays} days remaining
          </span>
        </div>
      </div>

      {/* Main 2-Column Player + Playlist */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Video Player & Session Controls */}
        <div className="space-y-5 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-950 shadow-sm">
            <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden bg-stone-950 px-5 pt-4 pb-12 text-center text-white sm:px-6">
              <img
                src="/images/hero-yoga.jpg"
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 h-full w-full object-cover transition duration-500 ${
                  isPlaying ? "scale-105 opacity-25" : "opacity-40"
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-emerald-950/50 to-stone-950/60" />

              <span className="relative z-10 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-emerald-200 backdrop-blur sm:text-xs">
                {currentActivity
                  ? `Day ${activeDay + 1} · ${currentActivity.time}`
                  : currentModule.time}
              </span>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? "Pause session" : "Play session"}
                className="relative z-10 mt-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-lg text-white shadow-lg transition hover:scale-105 hover:bg-emerald-600 sm:mt-5 sm:h-16 sm:w-16 sm:text-2xl"
              >
                {isPlaying ? "❚❚" : "▶"}
              </button>

              <h2 className="relative z-10 mt-2.5 text-sm font-semibold sm:mt-4 sm:text-xl">
                {currentActivity ? currentActivity.title : currentModule.title}
              </h2>
              <p className="relative z-10 mt-1.5 hidden max-w-md text-xs leading-relaxed text-stone-200 sm:block">
                {isPlaying
                  ? currentActivity
                    ? `Playing section ${activeActivity! + 1} of ${currentModule.activities.length} — breathe steadily and move at your own pace.`
                    : "Playing full 45-minute session — breathe steadily and move at your own pace."
                  : currentModule.description}
              </p>

              {/* Subtle bottom player bar */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between border-t border-white/10 bg-black/50 px-4 py-2 text-[11px] text-stone-200 sm:py-2.5 sm:text-xs">
                <span>
                  {currentActivity
                    ? `Day ${activeDay + 1} · Section ${activeActivity! + 1} of ${currentModule.activities.length}`
                    : `Day ${activeDay + 1} of ${COURSE.modules.length} · Full Session`}
                </span>
                <span>{currentActivity ? currentActivity.time : "45:00"} · HD</span>
              </div>
            </div>
          </div>

          {/* Action Bar: Prev / Mark Complete / Next */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectDay(Math.max(0, activeDay - 1))}
                disabled={activeDay === 0}
                className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous Day
              </button>
              <button
                type="button"
                onClick={() => selectDay(Math.min(COURSE.modules.length - 1, activeDay + 1))}
                disabled={activeDay === COURSE.modules.length - 1}
                className="rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-700 transition hover:bg-stone-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next Day →
              </button>
            </div>

            <button
              type="button"
              onClick={() => toggleComplete(activeDay)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                isCurrentCompleted
                  ? "bg-emerald-100 text-emerald-900 hover:bg-emerald-200"
                  : "bg-emerald-800 text-white hover:bg-emerald-900"
              }`}
            >
              {isCurrentCompleted ? "✓ Completed" : "Mark Day Complete"}
            </button>
          </div>

          {/* Session Details & Selectable Timed Sections */}
          <div className="rounded-2xl border border-stone-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold text-stone-900">
                About Day {activeDay + 1}: {currentModule.title}
              </h3>
              <span className="text-xs font-medium text-emerald-800">{currentModule.time}</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              {currentModule.description}
            </p>

            {/* Selectable 45-Minute Activity Sections */}
            <div className="mt-5 border-t border-stone-100 pt-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
                  Select a Section to Play ({COURSE.sessionLength})
                </h4>
                {activeActivity !== null && (
                  <button
                    type="button"
                    onClick={() => selectActivity(null)}
                    className="text-xs font-medium text-emerald-800 hover:underline"
                  >
                    Play Full Day (45 mins)
                  </button>
                )}
              </div>

              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {currentModule.activities.map((act, idx) => {
                  const isSectionActive = activeActivity === idx;
                  return (
                    <button
                      key={act.title}
                      type="button"
                      onClick={() => selectActivity(idx)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 text-left text-xs transition ${
                        isSectionActive
                          ? "border-emerald-700 bg-emerald-50/80 ring-1 ring-emerald-700/20"
                          : "border-stone-200 bg-stone-50 hover:border-stone-300 hover:bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                            isSectionActive
                              ? "bg-emerald-800 text-white"
                              : "bg-emerald-100 text-emerald-900"
                          }`}
                        >
                          {isSectionActive ? "▶" : idx + 1}
                        </span>
                        <span className="font-medium text-stone-900">{act.title}</span>
                      </div>
                      <span className="shrink-0 font-medium text-emerald-800">{act.time}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid gap-3 border-t border-stone-100 pt-4 text-xs text-stone-600 sm:grid-cols-3">
              <div className="rounded-xl bg-stone-50 p-3">
                <p className="font-semibold text-stone-800">Space</p>
                <p className="mt-0.5">Quiet spot with a yoga mat or rug</p>
              </div>
              <div className="rounded-xl bg-stone-50 p-3">
                <p className="font-semibold text-stone-800">Pace</p>
                <p className="mt-0.5">Skip or modify any stretch if needed</p>
              </div>
              <div className="rounded-xl bg-stone-50 p-3">
                <p className="font-semibold text-stone-800">Props</p>
                <p className="mt-0.5">Optional cushion &amp; glass of water</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: 5-Day Video Selector */}
        <aside className="lg:col-span-4">
          <div className="sticky top-20 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-900">5-Day Course Sessions</h2>
              <span className="text-xs text-stone-500">{COURSE.sessionLength}</span>
            </div>

            {/* Progress Bar */}
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
              <div
                className="h-full rounded-full bg-emerald-700 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <ul className="mt-4 space-y-2.5">
              {COURSE.modules.map((mod, idx) => {
                const isActive = idx === activeDay;
                const isDone = completedDays.includes(idx);

                return (
                  <li key={mod.title}>
                    <button
                      type="button"
                      onClick={() => selectDay(idx)}
                      className={`w-full rounded-xl border p-3.5 text-left transition ${
                        isActive
                          ? "border-emerald-700 bg-emerald-50/70 ring-1 ring-emerald-700/20"
                          : "border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                              isDone
                                ? "bg-emerald-700 text-white"
                                : isActive
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {isDone ? "✓" : idx + 1}
                          </span>
                          <div>
                            <p className="text-xs font-medium text-emerald-800">{mod.time}</p>
                            <p className="mt-0.5 text-sm font-semibold text-stone-900">
                              {mod.title}
                            </p>
                          </div>
                        </div>
                        {isActive && (
                          <span className="shrink-0 rounded bg-emerald-800 px-2 py-0.5 text-[10px] font-medium text-white">
                            Playing
                          </span>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
