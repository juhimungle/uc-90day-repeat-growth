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
  Search,
} from "lucide-react";
import {
  SOURCE_VOLUMES,
  GOLDEN_SET_ITEMS,
  HUMAN_OVERRIDES,
} from "@/data/evidenceLogData";
import { Tilt3DCard } from "@/components/Motion3D";

type EvidenceFilter = "All" | "Matches" | "Overrides / Mismatches";

export function EvidenceLogSection() {
  const [filter, setFilter] = useState<EvidenceFilter>("All");
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GOLDEN_SET_ITEMS.filter((i) => {
      if (filter === "Matches" && !i.match) return false;
      if (filter === "Overrides / Mismatches" && i.match) return false;
      if (!q) return true;
      return (
        i.snippet.toLowerCase().includes(q) ||
        i.source.toLowerCase().includes(q) ||
        i.humanLabel.dropoutDriver.toLowerCase().includes(q) ||
        i.humanLabel.category.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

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
    <section
      id="evidence-log"
      className="border-b border-slate-200 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.35 }}
            className="max-w-2xl"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Deliverable 4 · AI Evidence Log Inspector
            </span>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Audited Corpus, 20-Item Golden Set &amp; Human Overrides
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Transparent validation of the Discovery Engine against hand-labelled
              public feedback ({matchCount}/{GOLDEN_SET_ITEMS.length} agreement ·{" "}
              <strong>{agreementPct}%</strong>).
            </p>
          </motion.div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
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
          </motion.button>
        </div>

        {/* Source Volume Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {SOURCE_VOLUMES.map((src, idx) => (
            <Tilt3DCard
              key={src.source}
              delay={idx * 0.04}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-xs transition-shadow hover:shadow-md"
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
              <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                {src.biasNote}
              </p>
            </Tilt3DCard>
          ))}
        </div>

        {/* Golden Set Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-t-xl border border-b-0 border-slate-200 bg-slate-50 px-4 py-3 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <FileCheck2 className="h-4 w-4 text-blue-700" />
              <span>20-Item Hand-Labelled Golden Set</span>
            </div>
            <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-xs font-semibold text-teal-900">
              {agreementPct}% Agreement ({matchCount}/{GOLDEN_SET_ITEMS.length})
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search snippets or drivers..."
                aria-label="Search golden set"
                className="min-h-[40px] w-48 rounded-lg border border-slate-300 bg-white pl-8 pr-2.5 text-xs text-slate-900 focus:border-blue-600 focus:outline-none sm:w-56"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <SlidersHorizontal className="mr-0.5 h-3.5 w-3.5 text-slate-500" />
            {(["All", "Matches", "Overrides / Mismatches"] as const).map(
              (status) => {
                const active = filter === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setFilter(status)}
                    className={`relative min-h-[44px] rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? "text-white"
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="evidenceFilter"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-lg bg-slate-900"
                      />
                    )}
                    <span className="relative z-10">
                      {status}
                      {status === "All" && ` (${GOLDEN_SET_ITEMS.length})`}
                      {status === "Matches" && ` (${matchCount})`}
                      {status === "Overrides / Mismatches" &&
                        ` (${GOLDEN_SET_ITEMS.length - matchCount})`}
                    </span>
                  </button>
                );
              }
            )}
            </div>
          </div>
        </div>

        {/* Golden Set List */}
        <div className="max-h-[380px] divide-y divide-slate-200 overflow-y-auto rounded-b-xl border border-slate-200 bg-white">
          {filteredItems.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="p-3.5 hover:bg-slate-50/70"
            >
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
                      ? "border border-teal-200 bg-teal-50 text-teal-800"
                      : "border border-amber-200 bg-amber-50 text-amber-900"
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

              <p className="mt-1.5 text-xs leading-relaxed text-slate-800">
                &ldquo;{item.snippet}&rdquo;
              </p>

              <div className="mt-2 grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-2">
                <div className="rounded bg-slate-50 p-2">
                  <strong className="text-slate-700">Human Truth:</strong>{" "}
                  {item.humanLabel.category} · {item.humanLabel.sentiment} ·{" "}
                  {item.humanLabel.dropoutDriver}
                </div>
                <div className="rounded bg-blue-50/40 p-2">
                  <strong className="text-blue-900">AI Output:</strong>{" "}
                  {item.aiLabel.category} · {item.aiLabel.sentiment} ·{" "}
                  {item.aiLabel.dropoutDriver}
                </div>
              </div>

              {item.failureReason && (
                <p className="mt-1.5 text-xs font-medium text-amber-900">
                  <strong>Failure Reason:</strong> {item.failureReason}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        {/* 3 Human-in-the-Loop Overrides */}
        <div className="mt-7">
          <h3 className="text-base font-bold text-slate-900">
            3 Human-in-the-Loop AI Output Rejections &amp; Corrections
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
            {HUMAN_OVERRIDES.map((ovr, idx) => (
              <Tilt3DCard
                key={ovr.id}
                delay={idx * 0.05}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 shadow-xs transition-shadow hover:shadow-md"
              >
                <span className="text-xs font-bold text-blue-800">{ovr.id}</span>
                <h4 className="mt-1 text-sm font-bold text-slate-900">
                  {ovr.title}
                </h4>
                <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <p>
                    <strong className="text-slate-900">AI Output:</strong>{" "}
                    {ovr.aiOutput}
                  </p>
                  <p>
                    <strong className="text-slate-900">Why Rejected:</strong>{" "}
                    {ovr.whyRejected}
                  </p>
                  <p className="rounded border border-slate-200 bg-white p-2">
                    <strong className="text-teal-900">Rule Updated:</strong>{" "}
                    {ovr.ruleUpdated}
                  </p>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
