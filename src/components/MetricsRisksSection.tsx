"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, AlertTriangle, ChevronDown } from "lucide-react";
import { SUCCESS_METRICS, RISKS_AND_MITIGATIONS } from "@/data/projectData";
import { Tilt3DCard } from "@/components/Motion3D";

export function MetricsRisksSection() {
  const [openRisk, setOpenRisk] = useState<string>("risk-1");

  return (
    <>
      <section id="success" className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="max-w-3xl"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Parts 7 &amp; 8 · Success Metrics &amp; Risk Mitigations
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Measuring Real Value Without Over-Nudging Customers
            </h2>
          </motion.div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
            {SUCCESS_METRICS.map((m, idx) => (
              <Tilt3DCard
                key={m.name}
                delay={idx * 0.04}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 shadow-xs transition-shadow hover:shadow-md"
              >
                <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <Target className="h-3 w-3" />
                  {m.type}
                </span>
                <h3 className="mt-2 text-sm font-bold text-slate-900">
                  {m.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  <strong>Definition:</strong> {m.definition}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  <strong>Rationale:</strong> {m.rationale}
                </p>
              </Tilt3DCard>
            ))}
          </div>

          <div className="mt-9">
            <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <AlertTriangle className="h-5 w-5 text-amber-700" />
              Key Solution Risks &amp; Mitigation Plans
            </h3>

            <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
              {RISKS_AND_MITIGATIONS.map((r, idx) => {
                const isOpen = openRisk === r.id;
                return (
                  <Tilt3DCard
                    key={r.id}
                    delay={idx * 0.04}
                    className="rounded-xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenRisk(isOpen ? "" : r.id)}
                      className="flex min-h-[56px] w-full items-center justify-between gap-3 p-4 text-left"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Severity: {r.severity} · Likelihood: {r.likelihood}
                        </span>
                        <h4 className="mt-0.5 text-sm font-bold text-slate-900">
                          {r.risk}
                        </h4>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-slate-100 px-4 pb-4 pt-2.5"
                        >
                          <p className="text-xs leading-relaxed text-slate-700">
                            <strong className="text-teal-900">Mitigation:</strong>{" "}
                            {r.mitigation}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Tilt3DCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-900 py-7 text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-4 text-xs sm:flex-row sm:items-center sm:px-6">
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
