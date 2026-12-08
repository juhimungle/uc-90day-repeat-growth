"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitBranch, ArrowRight, Ban, ChevronDown } from "lucide-react";
import { METRIC_DECOMPOSITION } from "@/data/projectData";

export function MetricTreeSection() {
  const [expandedId, setExpandedId] = useState<string>("stage-1");

  return (
    <section
      id="metric-tree"
      className="border-b border-slate-200 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Part 2 · Business Metric Decomposition
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Breaking Down the 90-Day Repeat Booking Rate
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Click any stage to inspect where customer-side leakage happens and how
            to measure it without internal Urban Company telemetry.
          </p>
        </motion.div>

        <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {METRIC_DECOMPOSITION.map((node, index) => {
            const isOpen = expandedId === node.id;
            return (
              <motion.div
                key={node.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -2 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="rounded-xl border border-slate-200 bg-slate-50/70 transition-shadow hover:shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? "" : node.id)}
                  className="flex min-h-[56px] w-full flex-col gap-2 p-4 text-left"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                      <GitBranch className="h-3.5 w-3.5" />
                      {node.stage}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-900">
                        Leverage: {node.customerSideInfluence}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-500 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {node.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {node.description}
                  </p>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden border-t border-slate-200/80 px-4 pb-4 pt-3 text-xs"
                    >
                      <p className="text-slate-700">
                        <strong className="text-slate-900">
                          Where Leakage Happens:
                        </strong>{" "}
                        {node.leakageMechanism}
                      </p>
                      <p className="mt-1.5 text-slate-600">
                        <strong className="text-slate-800">
                          Measurable Without Internal Data:
                        </strong>{" "}
                        {node.measurableVia}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Out of scope strip */}
        <div className="mt-5 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-900 p-4 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Ban className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <p className="text-sm font-semibold">
                Explicitly Excluded from Customer-Side Levers
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                InstaHelp quick-service housekeeping, redos/warranty/refunded
                bookings, coupons/memberships/pricing, and pro payouts/supply.
              </p>
            </div>
          </div>
          <a
            href="#research"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            See Validation Research
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
