"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  FileCheck2,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
  SlidersHorizontal,
} from "lucide-react";
import {
  SOURCE_VOLUMES,
  GOLDEN_SET_ITEMS,
  HUMAN_OVERRIDES,
} from "@/data/evidenceLogData";

export function EvidenceLogSection() {
  const [filter, setFilter] = useState<"All" | "Match" | "Mismatch">("All");
  const [copied, setCopied] = useState(false);

  const filteredItems = useMemo(() => {
    if (filter === "Match") return GOLDEN_SET_ITEMS.filter((i) => i.match);
    if (filter === "Mismatch") return GOLDEN_SET_ITEMS.filter((i) => !i.match);
    return GOLDEN_SET_ITEMS;
  }, [filter]);

  const matchCount = GOLDEN_SET_ITEMS.filter((i) => i.match).length;
  const agreementPct = Math.round((matchCount / GOLDEN_SET_ITEMS.length) * 100);

  const handleCopyJson = async () => {
    const payload = {
      sourcesAnalyzed: SOURCE_VOLUMES,
      goldenSetSummary: {
        totalItems: GOLDEN_SET_ITEMS.length,
        matches: matchCount,
        mismatches: GOLDEN_SET_ITEMS.length - matchCount,
        agreementRate: `${agreementPct}%`,
      },
      goldenSet: GOLDEN_SET_ITEMS,
      humanOverrides: HUMAN_OVERRIDES,
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked in non-HTTPS context
    }
  };

  return (
    <section id="evidence-log" className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Deliverable 4 · AI Evidence Log Inspector
            </span>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Audited Corpus, 20-Item Golden Set &amp; Human Overrides
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Transparent validation of the Discovery Engine against hand-labelled
              public feedback ({matchCount}/{GOLDEN_SET_ITEMS.length} agreement ·{" "}
              <strong>{agreementPct}%</strong>).
            </p>
          </motion.div>

          <button
            type="button"
            onClick={() => void handleCopyJson()}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-teal-700" />
                Copied Evidence JSON
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Summary JSON
              </>
            )}
          </button>
        </div>

        {/* Source Volume Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SOURCE_VOLUMES.map((src) => (
            <div
              key={src.source}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-slate-900">
                  {src.itemsAnalyzed}
                </span>
                <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-900">
                  {src.share}
                </span>
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-800">
                {src.source}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                {src.biasNote}
              </p>
            </div>
          ))}
        </div>

        {/* Golden Set Filter Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-t-xl border border-b-0 border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
            <FileCheck2 className="h-4 w-4 text-blue-700" />
            <span>20-Item Hand-Labelled Golden Set</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <SlidersHorizontal className="mr-1 h-3.5 w-3.5 text-slate-500" />
            {(["All", "Match", "Mismatch"] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                className={`min-h-[36px] rounded-md px-3 text-xs font-semibold transition ${
                  filter === status
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {status}
                {status === "All" && ` (${GOLDEN_SET_ITEMS.length})`}
                {status === "Match" && ` (${matchCount})`}
                {status === "Mismatch" &&
                  ` (${GOLDEN_SET_ITEMS.length - matchCount})`}
              </button>
            ))}
          </div>
        </div>

        {/* Golden Set Table / Cards */}
        <div className="max-h-[420px] overflow-y-auto rounded-b-xl border border-slate-200 bg-white divide-y divide-slate-200">
          {filteredItems.map((item) => (
            <div key={item.id} className="p-4 hover:bg-slate-50/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-500">
                    {item.id}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                    {item.source}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    item.match
                      ? "bg-teal-50 text-teal-800 border border-teal-200"
                      : "bg-amber-50 text-amber-900 border border-amber-200"
                  }`}
                >
                  {item.match ? (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  ) : (
                    <XCircle className="h-3.5 w-3.5" />
                  )}
                  {item.match ? "Match" : "Mismatch"}
                </span>
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-800">
                &ldquo;{item.snippet}&rdquo;
              </p>

              <div className="mt-2.5 grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-2">
                <div className="rounded bg-slate-50 p-2">
                  <strong className="text-slate-700">Human Ground Truth:</strong>{" "}
                  {item.humanLabel.category} · {item.humanLabel.sentiment} ·{" "}
                  {item.humanLabel.dropoutDriver}
                </div>
                <div className="rounded bg-blue-50/40 p-2">
                  <strong className="text-blue-900">AI Prediction:</strong>{" "}
                  {item.aiLabel.category} · {item.aiLabel.sentiment} ·{" "}
                  {item.aiLabel.dropoutDriver}
                </div>
              </div>

              {item.failureReason && (
                <p className="mt-2 text-xs font-medium text-amber-900">
                  <strong>Failure Reason:</strong> {item.failureReason}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* 3 Human-in-the-Loop Overrides */}
        <div className="mt-10">
          <h3 className="text-base font-bold text-slate-900">
            3 Human-in-the-Loop AI Output Rejections &amp; Corrections
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {HUMAN_OVERRIDES.map((ovr) => (
              <div
                key={ovr.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4"
              >
                <span className="text-xs font-bold text-blue-800">{ovr.id}</span>
                <h4 className="mt-1 text-sm font-bold text-slate-900">
                  {ovr.title}
                </h4>
                <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700">
                  <p>
                    <strong className="text-slate-900">AI Output:</strong>{" "}
                    {ovr.aiOutput}
                  </p>
                  <p>
                    <strong className="text-slate-900">Why Rejected:</strong>{" "}
                    {ovr.whyRejected}
                  </p>
                  <p className="rounded bg-white p-2 border border-slate-200">
                    <strong className="text-teal-900">Rule Updated:</strong>{" "}
                    {ovr.ruleUpdated}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
