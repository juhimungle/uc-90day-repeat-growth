"use client";

import { motion } from "framer-motion";
import { GitBranch, ArrowRight, Ban } from "lucide-react";
import { METRIC_DECOMPOSITION } from "@/data/projectData";

export function MetricTreeSection() {
  return (
    <section id="metric-tree" className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35 }}
          className="max-w-3xl"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Part 2 · Business Metric Decomposition
          </span>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Breaking Down the 90-Day Repeat Booking Rate
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Decomposing <em>share of anchor customers completing another core booking within 90 days</em> into
            customer-side product outcomes and behaviors we can measure and influence.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {METRIC_DECOMPOSITION.map((node, index) => (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                    <GitBranch className="h-3.5 w-3.5" />
                    {node.stage}
                  </span>
                  <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
                    Customer Influence: {node.customerSideInfluence}
                  </span>
                </div>

                <h3 className="mt-2.5 text-base font-bold text-slate-900">
                  {node.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {node.description}
                </p>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-200/80 pt-3 text-xs">
                <p className="text-slate-700">
                  <strong className="text-slate-900">Where Leakage Happens:</strong>{" "}
                  {node.leakageMechanism}
                </p>
                <p className="text-slate-600">
                  <strong className="text-slate-800">Measurable Without Internal Data:</strong>{" "}
                  {node.measurableVia}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Out of scope strip */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-900 p-5 text-white sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Ban className="mt-0.5 h-5 w-5 shrink-0 text-amber-300" />
            <div>
              <p className="text-sm font-semibold">
                Explicitly Excluded from Customer-Side Levers
              </p>
              <p className="mt-0.5 text-xs text-slate-300">
                InstaHelp quick-service housekeeping, redos/warranty/refunded bookings,
                coupons/memberships/pricing, and professional payouts/supply management.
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
