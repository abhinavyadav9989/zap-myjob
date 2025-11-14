"use client";

import React, { useState } from "react";

type JourneyStepId =
  | "signup"
  | "resumeVault"
  | "discoverJobs"
  | "aiTailor"
  | "track"
  | "interview";

type JourneyStep = {
  id: JourneyStepId;
  emoji: string;
  label: string;
  title: string;
  phase: string;
  summary: string;
  keyPoints: string[];
  demoFocus: string[];
};

const journeySteps: JourneyStep[] = [
  {
    id: "signup",
    emoji: "👤",
    label: "Step 1",
    title: "Sign Up & Smart Onboarding",
    phase: "First 2 minutes",
    summary:
      "User creates a free account and answers a few quick questions about skills, experience, and job preferences.",
    keyPoints: [
      "Zero-friction sign up (email / social login)",
      "Short onboarding to understand profile & goals",
      "Sets the foundation for AI personalization",
    ],
    demoFocus: [
      "Show quick sign up & onboarding questions",
      "Highlight how we capture preferences (roles, locations, salary)",
      "Explain that this powers AI tailoring & analytics later",
    ],
  },
  {
    id: "resumeVault",
    emoji: "📄",
    label: "Step 2",
    title: "Build Your Resume Vault",
    phase: "Central hub",
    summary:
      "User adds a master resume and creates multiple tailored versions for different roles using the Resume Vault.",
    keyPoints: [
      "Unlimited resume versions in one place",
      "Set default resume & duplicate in one click",
      "Export as text/PDF for applications",
    ],
    demoFocus: [
      "Open the Resume Vault and show multiple versions",
      "Demonstrate quick duplication + edit flow",
      "Export one resume to PDF/Text to show real-world usability",
    ],
  },
  {
    id: "discoverJobs",
    emoji: "🔍",
    label: "Step 3",
    title: "Discover & Capture Jobs",
    phase: "Input from the real world",
    summary:
      "User adds job links from LinkedIn, Indeed, and company sites, creating a single, searchable list of opportunities.",
    keyPoints: [
      "Add jobs from any source with title, company, and link",
      "Store full job description & requirements",
      "AI match score shows how strong the fit is",
    ],
    demoFocus: [
      "Paste a real LinkedIn job into the app",
      "Show how the job card is created and scored",
      "Show how salary range and key requirements are stored",
    ],
  },
  {
    id: "aiTailor",
    emoji: "⚡",
    label: "Step 4",
    title: "AI Tailor Resume to Each Job",
    phase: "The 'wow' moment",
    summary:
      "For each job, ZapMyJob uses AI to generate tailored resume content that directly matches the posted requirements.",
    keyPoints: [
      "AI analyzes job description vs your resume",
      "Highlights relevant skills and experience",
      "Generates copy-ready bullet points and summaries",
    ],
    demoFocus: [
      "Pick a job from the list and run AI tailoring live",
      "Show side-by-side: original resume vs tailored content",
      "Copy generated content into the application field to prove usefulness",
    ],
  },
  {
    id: "track",
    emoji: "📊",
    label: "Step 5",
    title: "Application Tracker & Analytics",
    phase: "Staying in control",
    summary:
      "Every application is tracked with statuses, response rates, and follow-up reminders, visualized in a clean dashboard.",
    keyPoints: [
      "Kanban-style or pipeline view of applications",
      "Status stages: Saved → Applied → Interview → Offer",
      "Stats: number of applications, response rate, conversion to interview",
    ],
    demoFocus: [
      "Open the Application Tracker and move one job across stages",
      "Show analytics: applications this week, response rate, offers",
      "Highlight 'smart pacing' (daily application limits) concept",
    ],
  },
  {
    id: "interview",
    emoji: "🎯",
    label: "Step 6",
    title: "Interview Coach & Success",
    phase: "Closing the loop",
    summary:
      "Interviews are scheduled, synced to calendar, and supported with AI-powered prep tailored to each role.",
    keyPoints: [
      "Interview calendar view with upcoming slots",
      "Role-specific prep prompts and question banks",
      "Clear view of where the candidate is closest to an offer",
    ],
    demoFocus: [
      "Open Interview Coach and show an upcoming interview card",
      "Generate a short role-specific prep checklist",
      "Show how this connects back to the same job in the pipeline",
    ],
  },
];

const demoHighlights = [
  {
    title: "End-to-End Story in 5 Minutes",
    description:
      "From first login to landing an offer, we show how ZapMyJob keeps everything in one flow instead of scattered tools.",
    tag: "Narrative",
  },
  {
    title: "AI Tailoring Magic Live",
    description:
      "We pick a real job, run AI tailoring, and show how the system converts a generic resume into a laser-focused one.",
    tag: "AI Moment",
  },
  {
    title: "Visibility & Control for the User",
    description:
      "We zoom into analytics and trackers to show how users finally understand where their time is going and what works.",
    tag: "Outcomes",
  },
];

export default function ZapMyJobInfographic() {
  const [activeStepId, setActiveStepId] = useState<JourneyStepId>("aiTailor");

  const activeStep =
    journeySteps.find((step) => step.id === activeStepId) ?? journeySteps[0];

  return (
    <section className="relative overflow-hidden bg-slate-950 text-slate-50 py-16 md:py-20 lg:py-24">
      {/* Glow background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_55%),_radial-gradient(circle_at_bottom,_rgba(168,85,247,0.18),_transparent_55%)]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-xs font-medium uppercase tracking-wide text-slate-200">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            ZapMyJob · Interactive Journey
          </div>
          <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
            From{" "}
            <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-violet-400 bg-clip-text text-transparent">
              Job Search Chaos
            </span>{" "}
            to a Clear, AI-Powered Flow
          </h2>
          <p className="mt-4 text-sm md:text-base text-slate-300 max-w-2xl mx-auto">
            This infographic walks through the complete ZapMyJob experience and
            the exact moments we showcase in the live demo — from sign up to
            landing the offer.
          </p>
        </div>

        {/* Main infographic layout */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_minmax(0,_1.2fr)] items-stretch">
          {/* Left: Journey rail */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 backdrop-blur-md p-4 sm:p-5 lg:p-6 flex flex-col">
            <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2 mb-4">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sky-500/10 text-xs">
                🛤
              </span>
              Job Search Supercharged – User Journey
            </h3>

            <div className="relative flex-1">
              {/* Vertical rail */}
              <div className="absolute left-4 top-3 bottom-3 w-px bg-slate-700/60" />

              <div className="space-y-3 pl-9">
                {journeySteps.map((step, index) => {
                  const isActive = step.id === activeStepId;
                  const isCompleted =
                    journeySteps.findIndex((s) => s.id === activeStepId) >
                    index;

                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveStepId(step.id)}
                      className={[
                        "group w-full text-left rounded-xl border px-3 py-3.5 transition-all",
                        isActive
                          ? "border-sky-400/80 bg-sky-500/10 shadow-[0_0_0_1px_rgba(56,189,248,0.35)]"
                          : "border-slate-800/90 bg-slate-900/80 hover:border-slate-600 hover:bg-slate-900",
                      ].join(" ")}
                    >
                      <div className="flex items-start gap-3">
                        {/* Dot */}
                        <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-sm">
                          <span
                            className={[
                              "inline-flex h-3 w-3 rounded-full transition",
                              isActive
                                ? "bg-sky-400 shadow-[0_0_0_4px_rgba(56,189,248,0.35)]"
                                : isCompleted
                                ? "bg-emerald-400"
                                : "bg-slate-500",
                            ].join(" ")}
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs uppercase tracking-wide text-slate-400">
                                {step.label}
                              </span>
                              <span className="text-sm text-slate-300">
                                {step.phase}
                              </span>
                            </div>
                            <span className="text-lg">
                              {step.emoji}
                            </span>
                          </div>
                          <p
                            className={[
                              "mt-1 text-sm font-medium",
                              isActive ? "text-sky-100" : "text-slate-100",
                            ].join(" ")}
                          >
                            {step.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400 line-clamp-2 group-hover:line-clamp-none">
                            {step.summary}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-400">
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-2 py-1">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Current demo focus
              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-2 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Completed in flow
              </div>
              <div className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-2 py-1">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                Upcoming
              </div>
            </div>
          </div>

          {/* Right: Active step detail & demo story */}
          <div className="space-y-4 lg:space-y-5">
            {/* Active step card */}
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-900/60 backdrop-blur-md p-4 sm:p-5 lg:p-6 shadow-[0_18px_45px_rgba(15,23,42,0.75)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs text-slate-300 border border-slate-700/80">
                    <span className="text-base">{activeStep.emoji}</span>
                    <span className="font-medium">
                      {activeStep.label} · {activeStep.phase}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl md:text-2xl font-semibold text-slate-50">
                    {activeStep.title}
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-slate-300">
                    {activeStep.summary}
                  </p>
                </div>

                <div className="hidden sm:flex flex-col items-end gap-2">
                  <span className="rounded-full bg-emerald-500/10 text-emerald-300 text-[11px] font-medium px-2 py-1 border border-emerald-400/40">
                    Live in demo
                  </span>
                </div>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    What this step does for the user
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    {activeStep.keyPoints.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    How we showcase it in the demo
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    {activeStep.demoFocus.map((focus) => (
                      <li key={focus} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Demo highlight strip */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 backdrop-blur-md p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-sky-300">
                    ZapMyJob Demo – Storyboard
                  </p>
                  <p className="text-sm text-slate-300">
                    Three beats we want the audience to clearly remember.
                  </p>
                </div>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {demoHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-3.5 text-sm hover:border-sky-500/70 hover:bg-slate-900/80 transition-all"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {item.tag}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                    </div>
                    <p className="font-medium text-slate-50 text-[13px] leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-[12px] text-slate-400 leading-snug">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom strip: Before vs After summary */}
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-r from-rose-500/10 via-slate-900/60 to-emerald-500/10 px-4 py-3 flex flex-col md:flex-row md:items-center gap-3">
              <div className="flex items-center gap-2 text-xs md:text-sm text-slate-200">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-rose-500/20 text-[11px]">
                  🌀
                </span>
                <span className="font-medium">
                  Before ZapMyJob: scattered resumes, ad-hoc tracking, no
                  feedback loop.
                </span>
              </div>
              <div className="hidden md:block h-px flex-1 bg-slate-700/60" />
              <div className="flex items-center gap-2 text-xs md:text-sm text-emerald-200">
                <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/20 text-[11px]">
                  ⚡
                </span>
                <span className="font-medium">
                  After ZapMyJob: one unified flow from discovery → AI tailoring
                  → analytics → offer.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

