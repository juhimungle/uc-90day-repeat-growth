"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, ArrowDownRight, Sparkles } from "lucide-react";
import { PROJECT_META } from "@/data/projectData";

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 850;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setCount(Math.round(target * eased));
      if (elapsed < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function HeroSection() {
  return (
    <section
      id="overview"
      className="border-b border-slate-200 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <div className="mb-3 inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-teal-600" />
            <span>{PROJECT_META.program}</span>
            <span className="text-slate-400">·</span>
            <span>{PROJECT_META.cohort}</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[40px] lg:leading-[1.14]">
            Driving 90-Day Repeat Bookings at Urban Company Without Discounts
          </h1>

          <p className="mt-3 text-base leading-relaxed text-slate-600">
            {PROJECT_META.northStarGoal} Built strictly from the{" "}
            <strong className="font-semibold text-slate-900">
              customer&apos;s side
            </strong>
            —combining an AI Discovery Engine, metric decomposition, primary
            interviews, an audited Evidence Log, and a live{" "}
            <strong className="font-semibold text-slate-900">
              90-Day Home Care &amp; Need-Trigger MVP
            </strong>
            .
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#mvp"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              <Sparkles className="h-4 w-4" />
              Test 90-Day Home-Care MVP
            </motion.a>
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#discovery"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              Run AI Discovery Engine
              <ArrowDownRight className="h-4 w-4" />
            </motion.a>
          </div>
        </motion.div>

        {/* KPI Cards */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Repeat NTV Share",
              value: 84,
              suffix: "%",
              detail: "of Urban Company NTV comes from repeat customers",
            },
            {
              label: "Target Window",
              value: 90,
              suffix: " Days",
              detail: "post-anchor (excl. InstaHelp, redos, warranties, refunds)",
            },
            {
              label: "Golden Set Agreement",
              value: 85,
              suffix: "%",
              detail: "17/20 hand-labelled public items matched AI output",
            },
            {
              label: "Public Corpus Analyzed",
              value: 400,
              suffix: "+",
              detail: "reviews, Reddit threads, YouTube & investor letters",
            },
          ].map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 transition-shadow hover:shadow-sm"
            >
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {kpi.label}
              </p>
              <p className="mt-1.5 text-3xl font-bold tracking-tight text-slate-900">
                <AnimatedCounter target={kpi.value} suffix={kpi.suffix} />
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {kpi.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Hard Constraints Banner */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3 }}
          className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-4"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-teal-800" />
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Strict Project &amp; MVP Guardrails Enforced
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-700">
                <strong>Anchor Rule:</strong> {PROJECT_META.anchorDefinition}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PROJECT_META.hardConstraints.map((rule) => (
                  <span
                    key={rule}
                    className="inline-flex items-center rounded-md border border-teal-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700"
                  >
                    {rule}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
