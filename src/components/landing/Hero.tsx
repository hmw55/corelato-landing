"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Hero() {
  const [previewSidebarOpen, setPreviewSidebarOpen] = useState(false);

  const completed = 14;
  const inProgress = 6;
  const planned = 9;
  const total = completed + inProgress + planned;

  const completedPercent = (completed / total) * 100;
  const inProgressPercent = (inProgress / total) * 100;
  const plannedPercent = (planned / total) * 100;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[radial-gradient(circle_at_78%_22%,rgba(79,124,255,0.22),transparent_0%,transparent_28%),linear-gradient(180deg,#0f0f10_0%,#0f0f10_100%)] px-6 pb-24 pt-20 md:pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-4 py-2 text-sm text-[var(--primary-500)]">
            Under construction • Built for modern learners
          </div>

          <h1 className="text-5xl font-black leading-[1.05] tracking-tight text-[var(--text-primary)] md:text-6xl">
            Your learning,
            <br />
            <span className="text-[var(--primary-500)]">
              finally in one place.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-[var(--text-secondary)] lg:max-w-none">
            Corelato brings courses, notes, flashcards, study materials, and
            progress tracking together in one focused workspace for students,
            certification seekers, and lifelong learners.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:items-start lg:justify-start">
            <a
              href="#waitlist"
              className="inline-flex items-center justify-center rounded-full bg-[var(--primary-500)] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--primary-600)]"
            >
              Join waitlist
            </a>

            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-7 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tertiary)]"
            >
              Explore features
            </a>
          </div>

          <p className="mt-5 text-sm text-[var(--text-muted)]">
            Public notes, private notes, flashcards, study sessions, and more
            are on the way.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-8 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--primary-500)]/15 blur-3xl" />

          <div className="relative rounded-[28px] border border-[var(--border)] bg-[var(--bg-secondary)] p-4 shadow-2xl shadow-black/25">
            <div className="rounded-[22px] border border-[var(--border)] bg-[var(--bg-primary)]">
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
                <div
                  className="flex items-baseline text-xl font-bold"
                  style={{ fontFamily: "Satoshi, Inter, sans-serif" }}
                >
                  <span className="text-[var(--text-primary)]">Corelato</span>
                  <span className="ml-0.5 text-[1.35rem] leading-none text-[var(--primary-600)]">
                    .
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewSidebarOpen((prev) => !prev)}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-tertiary)] lg:hidden"
                    aria-label={
                      previewSidebarOpen
                        ? "Close preview sidebar"
                        : "Open preview sidebar"
                    }
                  >
                    {previewSidebarOpen ? <X size={18} /> : <Menu size={18} />}
                  </button>

                  <div className="rounded-full border border-[var(--border)] bg-[var(--bg-secondary)] px-3 py-1 text-xs text-[var(--text-secondary)]">
                    Preview
                  </div>
                </div>
              </div>

              <div className="relative grid min-h-[420px] gap-0 overflow-hidden lg:grid-cols-[220px_1fr]">
                {previewSidebarOpen && (
                  <button
                    type="button"
                    onClick={() => setPreviewSidebarOpen(false)}
                    className="absolute inset-0 z-10 bg-black/30 lg:hidden"
                    aria-label="Close preview sidebar overlay"
                  />
                )}

                <aside
                  className={`absolute left-0 top-0 z-20 h-full w-[220px] border-r border-[var(--border)] bg-[var(--bg-secondary)] p-4 transition-transform duration-200 lg:static lg:block lg:translate-x-0 ${
                    previewSidebarOpen ? "translate-x-0" : "-translate-x-full"
                  }`}
                >
                  <div className="space-y-2">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-sm font-medium text-[var(--text-primary)]">
                      Dashboard
                    </div>
                    <div className="rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">
                      Courses
                    </div>
                    <div className="rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">
                      Notes
                    </div>
                    <div className="rounded-2xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">
                      Flashcards
                    </div>
                  </div>
                </aside>

                <div className="p-5 md:p-6">
                  <div className="mb-5 text-center">
                    <p className="text-sm text-[var(--text-muted)]">
                      Learning dashboard
                    </p>
                    <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
                      Welcome back
                    </h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-center">
                      <p className="text-sm text-[var(--text-muted)]">
                        Study streak
                      </p>
                      <p className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
                        12
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        days
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-center">
                      <p className="text-sm text-[var(--text-muted)]">
                        Sessions this week
                      </p>
                      <p className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
                        8
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        focused sessions
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-center sm:col-span-2 xl:col-span-1">
                      <p className="text-sm text-[var(--text-muted)]">
                        Active courses
                      </p>
                      <p className="mt-2 text-3xl font-bold text-[var(--text-primary)]">
                        5
                      </p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        currently tracked
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-center">
                    <p className="text-sm text-[var(--text-muted)]">
                      Learning progress
                    </p>

                    <div className="mt-4 h-4 w-full overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
                      <div className="flex h-full w-full">
                        <div
                          className="h-full bg-emerald-500"
                          style={{ width: `${completedPercent}%` }}
                        />
                        <div
                          className="h-full bg-[var(--primary-500)]"
                          style={{ width: `${inProgressPercent}%` }}
                        />
                        <div
                          className="h-full bg-amber-400"
                          style={{ width: `${plannedPercent}%` }}
                        />
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3">
                        <div className="mx-auto mb-2 h-2.5 w-2.5 rounded-full bg-emerald-500" />
                        <p className="text-xs text-[var(--text-muted)]">
                          Completed
                        </p>
                        <p className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                          {completed}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3">
                        <div className="mx-auto mb-2 h-2.5 w-2.5 rounded-full bg-[var(--primary-500)]" />
                        <p className="text-xs text-[var(--text-muted)]">
                          In progress
                        </p>
                        <p className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                          {inProgress}
                        </p>
                      </div>

                      <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3">
                        <div className="mx-auto mb-2 h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <p className="text-xs text-[var(--text-muted)]">
                          Planned
                        </p>
                        <p className="mt-1 text-lg font-bold text-[var(--text-primary)]">
                          {planned}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-secondary)] p-4 text-center">
                    <p className="text-sm text-[var(--text-muted)]">
                      Current focus
                    </p>
                    <p className="mt-2 text-base font-medium text-[var(--text-primary)]">
                      Reviewing flashcards, organizing notes, and planning next
                      study block
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}