"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Target, CheckCircle2, XCircle, ShieldAlert } from "lucide-react";
import { USER_INTERVIEWS, RESEARCH_EVOLUTION } from "@/data/projectData";

export function ResearchProblemSection() {
  const [tab, setTab] = useState<"interviews" | "problem">("interviews");

  return (
    <section id="research" className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Parts 3 &amp; 4 · Primary Research &amp; Problem Definition
          </span>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Why Satisfied Customers Still Don&apos;t Rebook Within 90 Days
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            6 qualitative interviews (completed UC booking in last 6 months; 3
            repeaters &amp; 3 non-repeaters across AC, Cleaning, Salon, Plumbing, and
            Appliances; zero PII/invoices collected).
          </p>
        </motion.div>

        {/* Tab Switcher */}
        <div className="mt-6 flex flex-wrap gap-2">
          {[
            { id: "interviews" as const, label: "Primary Interviews (N=6)", icon: Users },
            { id: "problem" as const, label: "Problem Definition & Evolution", icon: Target },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  active ? "text-blue-800" : "text-slate-600 hover:bg-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="researchTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-blue-200 bg-white shadow-xs"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {tab === "interviews" ? (
            <motion.div
              key="interviews"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
            >
              {USER_INTERVIEWS.map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-500">
                        {rec.id} · {rec.city}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          rec.repeatedWithin90Days
                            ? "bg-teal-50 text-teal-800 border border-teal-200"
                            : "bg-amber-50 text-amber-900 border border-amber-200"
                        }`}
                      >
                        {rec.repeatedWithin90Days ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <XCircle className="h-3 w-3" />
                        )}
                        {rec.repeatedWithin90Days ? "90d Repeater" : "Non-Repeater"}
                      </span>
                    </div>

                    <h3 className="mt-2 text-sm font-bold text-slate-900">
                      {rec.persona}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Anchor: {rec.anchorCategory} · Lifetime Bookings:{" "}
                      <strong>{rec.lifetimeBookings}</strong>
                    </p>

                    <blockquote className="mt-3 border-l-2 border-blue-600 pl-3 text-xs italic leading-relaxed text-slate-700">
                      &ldquo;{rec.keyQuote}&rdquo;
                    </blockquote>
                  </div>

                  <p className="mt-4 border-t border-slate-100 pt-2.5 text-[11px] font-medium text-slate-500">
                    {rec.behaviorPattern}
                  </p>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="problem"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6 space-y-6"
            >
              {/* Evolution strip */}
              <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
                {RESEARCH_EVOLUTION.map((step) => (
                  <div
                    key={step.stage}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className="text-xs font-bold text-blue-800">{step.stage}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {step.takeaway}
                    </p>
                  </div>
                ))}
              </div>

              {/* Structured Problem Articulation */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <h3 className="text-base font-bold text-slate-900">
                    Core Problem Statement (Non-Failure Churn)
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                    <li>
                      <strong>Target Segment:</strong> Metro/Tier-1 urban working
                      households (1–3 lifetime UC bookings) with a satisfactory
                      anchor booking in AC, Appliance, or Deep Cleaning.
                    </li>
                    <li>
                      <strong>Journey Scenario:</strong> Days 7–75 post-anchor, when
                      preventive or adjacent household needs quietly emerge.
                    </li>
                    <li>
                      <strong>Root Cause:</strong> UC treats booking completion as
                      the end of a transaction rather than the start of a 90-day
                      home-care cycle—leaving users with no care memory, no DIY
                      self-check triggers, and high mental effort to recall UC.
                    </li>
                    <li>
                      <strong>Existing Workarounds:</strong> Society WhatsApp groups,
                      building watchmen, speed-dial local technicians, or waiting
                      until an emergency breakdown.
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-5">
                  <div className="flex items-center gap-2 text-amber-900">
                    <ShieldAlert className="h-5 w-5" />
                    <h3 className="text-base font-bold">
                      Rejected Shallow Framing &amp; Value Case
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                    <strong>Explicitly Rejected:</strong> &ldquo;Customers had a bad
                    experience&rdquo; or &ldquo;Customers need an offer to come
                    back.&rdquo; Our interviews proved non-repeaters often had
                    5-star anchor jobs.
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700">
                    <strong>User Value:</strong> Prevents expensive emergency
                    breakdowns through 2-minute DIY self-checks and seasonal clarity—without
                    spammy upsells.
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700">
                    <strong>Urban Company Business Value:</strong> Converts
                    one-off core bookings into multi-category 90-day habits,
                    protecting the ~84% repeat NTV flywheel with zero margin
                    erosion from discounts.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
