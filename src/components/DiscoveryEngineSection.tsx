"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  AlertTriangle,
  BarChart3,
  Scale,
  ChevronDown,
  Loader2,
} from "lucide-react";
import { DISCOVERY_SAMPLES } from "@/data/discoverySamples";
import { OPPORTUNITY_MATRIX } from "@/data/projectData";
import {
  analyzeFeedbackHeuristic,
  type DiscoveryResult,
} from "@/lib/discoveryEngine";
import { Reveal3D } from "@/components/Motion3D";

export function DiscoveryEngineSection() {
  const [text, setText] = useState(DISCOVERY_SAMPLES[0].text);
  const [source, setSource] = useState(DISCOVERY_SAMPLES[0].source);
  const [city, setCity] = useState(DISCOVERY_SAMPLES[0].city);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DiscoveryResult>(() =>
    analyzeFeedbackHeuristic(
      DISCOVERY_SAMPLES[0].text,
      DISCOVERY_SAMPLES[0].source,
      DISCOVERY_SAMPLES[0].city
    )
  );

  const [activeTab, setActiveTab] = useState<"matrix" | "bias">("matrix");
  const [expandedOpp, setExpandedOpp] = useState<string>("opp-1");

  const runAnalysis = async (
    customText = text,
    customSource = source,
    customCity = city
  ) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/discover", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: customText,
          source: customSource,
          city: customCity,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Analysis failed.");
      } else {
        setResult(data as DiscoveryResult);
      }
    } catch {
      setError("Network error while running discovery engine.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="discovery"
      className="border-b border-slate-200 bg-slate-50 py-10 sm:py-12"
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
            Part 1 · AI-Powered Discovery Engine
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Analyzing Public Home-Service Conversations at Scale
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Click any public preset or paste custom feedback to test live
            classification with{" "}
            <strong className="text-slate-900">negative-review bias</strong> and{" "}
            <strong className="text-slate-900">silent-churn</strong> adjustments.
          </p>
        </motion.div>

        {/* Live Classifier Grid */}
        <Reveal3D>
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Input Column */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900">
                1. Choose a Preset Scenario or Paste Public Text
              </h3>
              <span className="text-xs text-slate-500">
                Permitted public sources only
              </span>
            </div>

            <div className="mb-3.5 flex flex-wrap gap-2">
              {DISCOVERY_SAMPLES.map((sample) => {
                const selected = text === sample.text;
                return (
                  <motion.button
                    key={sample.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setText(sample.text);
                      setSource(sample.source);
                      setCity(sample.city);
                      void runAnalysis(sample.text, sample.source, sample.city);
                    }}
                    className={`min-h-[44px] rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition ${
                      selected
                        ? "border-blue-600 bg-blue-50 text-blue-800 shadow-xs"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {sample.label}
                  </motion.button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="disc-source"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  Source Type
                </label>
                <select
                  id="disc-source"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                >
                  <option>Reddit (r/bangalore)</option>
                  <option>Reddit (r/mumbai)</option>
                  <option>Play Store Review</option>
                  <option>App Store Review</option>
                  <option>Trustpilot</option>
                  <option>YouTube Comment</option>
                  <option>Consumer Forum</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="disc-city"
                  className="mb-1 block text-xs font-medium text-slate-700"
                >
                  City / Market
                </label>
                <input
                  id="disc-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  placeholder="e.g. Bengaluru, Mumbai"
                />
              </div>
            </div>

            <div className="mt-3">
              <div className="mb-1 flex items-center justify-between">
                <label
                  htmlFor="disc-text"
                  className="block text-xs font-medium text-slate-700"
                >
                  Public Feedback Snippet
                </label>
                {text.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setText("")}
                    className="text-xs font-medium text-slate-500 hover:text-slate-800"
                  >
                    Clear text
                  </button>
                )}
              </div>
              <textarea
                id="disc-text"
                rows={3}
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                placeholder="Paste any public app review, Reddit comment, or complaint forum post..."
              />
            </div>

            {error && (
              <p className="mt-2 text-xs font-medium text-amber-800">{error}</p>
            )}

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
              <motion.button
                type="button"
                disabled={loading}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => void runAnalysis()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                {loading ? "Analyzing with AI..." : "Analyze Feedback"}
              </motion.button>
              <span className="text-xs text-slate-500">
                Live Groq / LLM API with zero-config fallback
              </span>
            </div>
          </div>

          {/* Output Column */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                2. Structured Discovery Output
              </h3>
              <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                {result.engineMode}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={result.dropoutDriver + result.opportunityScore + result.category}
                initial={{ opacity: 0, rotateX: -12, y: 10 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, rotateX: 12, y: -10 }}
                transition={{ duration: 0.25 }}
                style={{ perspective: 900, transformStyle: "preserve-3d" }}
                className="mt-3.5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white">
                    {result.category}
                  </span>
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                      result.sentiment === "Positive"
                        ? "border border-teal-200 bg-teal-50 text-teal-800"
                        : result.sentiment === "Negative"
                          ? "border border-amber-200 bg-amber-50 text-amber-900"
                          : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    Sentiment: {result.sentiment}
                  </span>
                </div>

                {result.excludedFromMetric && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-2.5 text-xs text-amber-900">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <strong>Metric Exclusion:</strong> InstaHelp is excluded from
                      the 90-day core repeat metric.
                    </span>
                  </div>
                )}

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>90-Day Dropout Driver</span>
                    <span className="font-bold text-blue-800">
                      Opportunity: {result.opportunityScore}/100
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {result.dropoutDriver}
                  </p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      className="h-full rounded-full bg-blue-700"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(Math.max(result.opportunityScore, 0), 100)}%` }}
                      transition={{ type: "spring", stiffness: 220, damping: 24 }}
                    />
                  </div>
                </div>

                <div className="rounded-lg border border-blue-100 bg-blue-50/50 p-3">
                  <p className="text-xs font-semibold text-blue-900">
                    Bias &amp; Silent-Churn Adjustment
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {result.biasAdjustment}
                  </p>
                </div>

                <div className="rounded-lg border border-teal-100 bg-teal-50/50 p-3">
                  <p className="text-xs font-semibold text-teal-900">
                    Customer-Side Insight (Zero Discounts)
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700">
                    {result.actionableInsight}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </Reveal3D>

        {/* Opportunity Matrix & Bias Explainer Tabs */}
        <div className="mt-7 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3.5">
            {[
              {
                id: "matrix" as const,
                label: "Opportunity Comparison Matrix",
                icon: BarChart3,
              },
              {
                id: "bias" as const,
                label: "Bias & Silence Mitigation",
                icon: Scale,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                    active ? "text-blue-800" : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="discoveryTab"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 -z-0 rounded-lg border border-blue-200 bg-blue-50"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "matrix" ? (
              <motion.div
                key="matrix"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 space-y-2.5"
              >
                {OPPORTUNITY_MATRIX.map((opp) => {
                  const isOpen = expandedOpp === opp.id;
                  return (
                    <div
                      key={opp.id}
                      className={`rounded-xl border transition ${
                        opp.selectedForMvp
                          ? "border-blue-200 bg-blue-50/25"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setExpandedOpp(isOpen ? "" : opp.id)}
                        className="flex min-h-[52px] w-full items-center justify-between gap-4 p-3.5 text-left"
                      >
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex h-7 w-12 items-center justify-center rounded-md bg-slate-900 text-xs font-bold text-white">
                            {opp.score}/100
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">
                              {opp.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {opp.estimatedShareOfChurn} · Leverage:{" "}
                              <strong>{opp.customerSideLeverage}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          {opp.selectedForMvp && (
                            <span className="hidden rounded-full bg-teal-100 px-2.5 py-0.5 text-xs font-semibold text-teal-900 sm:inline-block">
                              Selected for MVP
                            </span>
                          )}
                          <ChevronDown
                            className={`h-4 w-4 text-slate-500 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden border-t border-slate-200/70 px-4 pb-3.5 pt-2.5"
                          >
                            <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
                              {opp.summary}
                            </p>
                            <p className="mt-1.5 text-xs text-slate-500">
                              <strong>Evidence Signal:</strong> {opp.evidenceSignal}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div
                key="bias"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2"
              >
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Bias 1: Negative-Review Over-Representation
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    Trustpilot and consumer forums skew heavily toward 1-star
                    operational failures. Naive frequency counting makes ops/pricing
                    look like the only problem.
                  </p>
                  <p className="mt-2 text-xs font-medium text-blue-800">
                    Mitigation: Stratified sampling across Reddit household threads
                    and satisfied-user commentary, filtered against pro-ops/pricing
                    constraints.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="text-sm font-semibold text-slate-900">
                    Bias 2: Silent Churners Leave Zero Public Trace
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    Customers whose anchor booking went smoothly—yet never returned
                    within 90 days—rarely write reviews.
                  </p>
                  <p className="mt-2 text-xs font-medium text-teal-800">
                    Mitigation: Extracted &ldquo;ambient switching&rdquo; signals
                    (WhatsApp groups, watchman/local contacts) and validated
                    non-failure churn in Part 3 interviews (N=6).
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
