"use client";

import { motion } from "framer-motion";
import { Target, AlertTriangle } from "lucide-react";
import { SUCCESS_METRICS, RISKS_AND_MITIGATIONS } from "@/data/projectData";

export function MetricsRisksSection() {
  return (
    <>
      <section id="success" className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Part 7: Success Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Parts 7 &amp; 8 · Success Metrics &amp; Risk Mitigations
            </span>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Measuring Real Value Without Over-Nudging Customers
            </h2>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SUCCESS_METRICS.map((m) => (
              <div
                key={m.name}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    <Target className="h-3 w-3" />
                    {m.type}
                  </span>
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900">
                  {m.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  <strong>Definition:</strong> {m.definition}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  <strong>Rationale:</strong> {m.rationale}
                </p>
              </div>
            ))}
          </div>

          {/* Part 8: Risks & Mitigations */}
          <div className="mt-12">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <AlertTriangle className="h-5 w-5 text-amber-700" />
              Key Solution Risks &amp; Mitigation Plans
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {RISKS_AND_MITIGATIONS.map((r) => (
                <div
                  key={r.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Severity: {r.severity} · Likelihood: {r.likelihood}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-sm font-bold text-slate-900">
                    {r.risk}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-700">
                    <strong className="text-teal-900">Mitigation:</strong>{" "}
                    {r.mitigation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-900 py-8 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
          <p>
            NextLeap PM Fellowship Graduation Project (Nov 2026) · Consumer Growth
            Case Study &amp; Customer-Side AI MVP
          </p>
          <p className="text-slate-400">
            Zero discounts · Zero scraping · No personal/fellow identifiers
          </p>
        </div>
      </footer>
    </>
  );
}
