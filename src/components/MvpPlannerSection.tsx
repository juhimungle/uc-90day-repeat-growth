"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CalendarCheck2,
  ShieldCheck,
  Sparkles,
  Copy,
  Check,
  Loader2,
  FlaskConical,
  CheckSquare,
  Square,
} from "lucide-react";
import {
  generateMvpPlanHeuristic,
  type MvpPlanResponse,
} from "@/lib/mvpPlanner";
import { MVP_USER_TESTING } from "@/data/projectData";
import { Tilt3DCard } from "@/components/Motion3D";

export function MvpPlannerSection() {
  const [anchorService, setAnchorService] = useState("AC Service / Repair");
  const [city, setCity] = useState("Bengaluru");
  const [season, setSeason] = useState("Pre-Monsoon / Humid");
  const [householdSetup, setHouseholdSetup] = useState(
    "2BHK Apartment (Working Couple)"
  );

  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<MvpPlanResponse>(() =>
    generateMvpPlanHeuristic(
      "AC Service / Repair",
      "Bengaluru",
      "Pre-Monsoon / Humid",
      "2BHK Apartment (Working Couple)"
    )
  );
  const [completedWindows, setCompletedWindows] = useState<Record<string, boolean>>({});
  const [copiedPlan, setCopiedPlan] = useState(false);
  const [activeTab, setActiveTab] = useState<"planner" | "testing">("planner");

  const generatePlan = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/mvp-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anchorService,
          city,
          season,
          householdSetup,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as MvpPlanResponse;
        setPlan(data);
        setCompletedWindows({});
      }
    } finally {
      setLoading(false);
    }
  };

  const toggleCheckpoint = (windowKey: string) => {
    setCompletedWindows((prev) => ({
      ...prev,
      [windowKey]: !prev[windowKey],
    }));
  };

  const completedCount = plan.checkpoints.filter(
    (cp) => completedWindows[cp.window]
  ).length;

  const copyChecklist = async () => {
    const text = [
      `90-Day Home Care Plan (${plan.anchorService} · ${plan.city} · ${plan.season})`,
      plan.summaryNote,
      "",
      ...plan.checkpoints.map(
        (cp) =>
          `[${cp.window}] ${cp.phaseTitle}\n- DIY Self-Check: ${cp.diySelfCheck}\n- Why Now: ${cp.whyNow}\n- Action: ${cp.recommendedAction} (${cp.paidServiceNeeded})`
      ),
    ].join("\n\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopiedPlan(true);
      setTimeout(() => setCopiedPlan(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="mvp"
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
            Parts 5 &amp; 6 · Customer-Side AI-Native MVP &amp; User Testing
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            90-Day Home Care &amp; Need-Trigger Planner
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Turns a completed anchor booking into a personalized 90-day care
            rhythm with{" "}
            <strong className="text-slate-900">DIY self-checks first</strong>—solving
            post-service forgetfulness without discounts or pushy upsells.
          </p>
        </motion.div>

        {/* Compliance Banner */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-slate-800">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" />
          <p className="leading-relaxed">
            <strong>Strict MVP Compliance:</strong> This standalone customer-side
            assistant works purely from user inputs and public home-care
            knowledge. It <strong>does not</strong> book services, message Urban
            Company or professionals, take any action on a customer&apos;s account,
            or scrape Urban Company.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            {
              id: "planner" as const,
              label: "Live 90-Day Planner MVP",
              icon: CalendarCheck2,
            },
            {
              id: "testing" as const,
              label: "User Testing & v1.1 Iterations (N=3)",
              icon: FlaskConical,
            },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`relative inline-flex min-h-[44px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  active ? "text-blue-800" : "text-slate-600 hover:bg-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="mvpTab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg border border-blue-200 bg-white shadow-xs"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4" />
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "planner" ? (
            <motion.div
              key="planner"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12"
            >
              {/* Form */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Configure Completed Anchor Service
                </h3>

                <div className="mt-3.5 space-y-3">
                  <div>
                    <label
                      htmlFor="mvp-service"
                      className="mb-1 block text-xs font-medium text-slate-700"
                    >
                      Completed Anchor Service
                    </label>
                    <select
                      id="mvp-service"
                      value={anchorService}
                      onChange={(e) => setAnchorService(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
                    >
                      <option>AC Service / Repair</option>
                      <option>Deep Home Cleaning</option>
                      <option>Plumbing &amp; Bathroom Care</option>
                      <option>Appliance Maintenance</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mvp-city"
                      className="mb-1 block text-xs font-medium text-slate-700"
                    >
                      City
                    </label>
                    <input
                      id="mvp-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mvp-season"
                      className="mb-1 block text-xs font-medium text-slate-700"
                    >
                      Current Season / Climate
                    </label>
                    <select
                      id="mvp-season"
                      value={season}
                      onChange={(e) => setSeason(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
                    >
                      <option>Pre-Monsoon / Humid</option>
                      <option>Peak Summer / High Dust</option>
                      <option>Monsoon / Damp</option>
                      <option>Winter / Post-Festive</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mvp-home"
                      className="mb-1 block text-xs font-medium text-slate-700"
                    >
                      Household Setup
                    </label>
                    <select
                      id="mvp-home"
                      value={householdSetup}
                      onChange={(e) => setHouseholdSetup(e.target.value)}
                      className="min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900"
                    >
                      <option>2BHK Apartment (Working Couple)</option>
                      <option>3BHK Family Home (Kids / Elderly)</option>
                      <option>1BHK Solo Renter</option>
                      <option>Independent House (Pets)</option>
                    </select>
                  </div>

                  <motion.button
                    type="button"
                    disabled={loading}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => void generatePlan()}
                    className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:opacity-60"
                  >
                    {loading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    {loading
                      ? "Generating AI Roadmap..."
                      : "Generate 90-Day Care Roadmap"}
                  </motion.button>
                </div>
              </div>

              {/* Timeline Output */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-8">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3.5">
                  <div>
                    <h3 className="text-base font-bold text-slate-900">
                      {plan.anchorService} · {plan.city} ({plan.season})
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {plan.summaryNote}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => void copyChecklist()}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    {copiedPlan ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-teal-700" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy 90-Day Checklist
                      </>
                    )}
                  </motion.button>
                </div>

                {/* Interactive Checkpoint Progress Bar */}
                <div className="mt-3.5 flex items-center justify-between gap-3 text-xs">
                  <span className="font-medium text-slate-700">
                    Self-Check Progress: <strong>{completedCount}/{plan.checkpoints.length}</strong> completed
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {plan.engineMode}
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-teal-600"
                    initial={false}
                    animate={{
                      width: `${
                        plan.checkpoints.length > 0
                          ? (completedCount / plan.checkpoints.length) * 100
                          : 0
                      }%`,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>

                <div className="relative mt-4 space-y-3 pl-4 before:absolute before:bottom-4 before:left-[7px] before:top-4 before:w-0.5 before:bg-slate-200">
                  {plan.checkpoints.map((cp, idx) => {
                    const isDone = Boolean(completedWindows[cp.window]);
                    return (
                      <motion.div
                        key={cp.window + plan.anchorService}
                        initial={{ opacity: 0, rotateX: 10, y: 12 }}
                        animate={{ opacity: 1, rotateX: 0, y: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.08 }}
                        style={{ perspective: 900, transformStyle: "preserve-3d" }}
                        whileHover={{ y: -2 }}
                        className={`relative rounded-xl border p-4 shadow-xs transition ${
                          isDone
                            ? "border-teal-300 bg-teal-50/40"
                            : "border-slate-200 bg-slate-50/70"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[15px] top-5 h-3.5 w-3.5 rounded-full border-2 border-white shadow-xs ${
                            isDone ? "bg-teal-600" : "bg-blue-700"
                          }`}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleCheckpoint(cp.window)}
                              aria-label={`Mark ${cp.window} milestone complete`}
                              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md text-slate-700 hover:bg-white"
                            >
                              {isDone ? (
                                <CheckSquare className="h-5 w-5 text-teal-700" />
                              ) : (
                                <Square className="h-5 w-5 text-slate-400" />
                              )}
                            </button>
                            <span className="rounded-md bg-blue-700 px-2.5 py-1 text-xs font-bold text-white">
                              {cp.window}
                            </span>
                            <h4
                              className={`text-sm font-bold ${
                                isDone
                                  ? "text-teal-900 line-through"
                                  : "text-slate-900"
                              }`}
                            >
                              {cp.phaseTitle}
                            </h4>
                          </div>
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              cp.paidServiceNeeded.startsWith("No")
                                ? "bg-teal-100 text-teal-900"
                                : "bg-slate-200 text-slate-800"
                            }`}
                          >
                            {cp.paidServiceNeeded}
                          </span>
                        </div>

                        <div className="mt-2.5 space-y-1.5 pl-1 text-xs leading-relaxed text-slate-700">
                          <p>
                            <strong className="text-slate-900">
                              2-Min DIY Self-Check:
                            </strong>{" "}
                            {cp.diySelfCheck}
                          </p>
                          <p>
                            <strong className="text-slate-900">
                              Why This Matters Now:
                            </strong>{" "}
                            {cp.whyNow}
                          </p>
                          <p>
                            <strong className="text-slate-900">Next Step:</strong>{" "}
                            {cp.recommendedAction}
                          </p>
                          {cp.suggestedCoreCategory && (
                            <p className="pt-0.5 font-medium text-blue-800">
                              Relevant Core Category (if triggered):{" "}
                              {cp.suggestedCoreCategory}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="testing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {MVP_USER_TESTING.map((item, idx) => (
                <Tilt3DCard
                  key={item.userLabel}
                  delay={idx * 0.05}
                  className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-md"
                >
                  <p className="text-xs font-bold text-blue-800">
                    {item.userLabel}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.segment}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                    <strong>Task:</strong> {item.taskAttempted}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                    <strong>Observation:</strong> {item.observation}
                  </p>
                  <div className="mt-2.5 rounded-lg border border-teal-200 bg-teal-50/60 p-2.5 text-xs text-teal-950">
                    <strong>v1.1 Iteration Shipped:</strong> {item.v1Change}
                  </div>
                </Tilt3DCard>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
