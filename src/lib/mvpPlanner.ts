export interface TimelineCheckpoint {
  window: string;
  phaseTitle: string;
  diySelfCheck: string;
  whyNow: string;
  recommendedAction: string;
  paidServiceNeeded: "No — DIY Check Only" | "Optional Preventive Check" | "Book Core Service Only If Triggered";
  suggestedCoreCategory?: string;
}

export interface MvpPlanResponse {
  anchorService: string;
  city: string;
  season: string;
  householdSetup: string;
  summaryNote: string;
  checkpoints: TimelineCheckpoint[];
  engineMode: "Groq API" | "Gemini API" | "OpenAI API" | "Domain Home-Care Planner (Zero-Config)";
}

const SERVICE_PLANS: Record<string, TimelineCheckpoint[]> = {
  "AC Service / Repair": [
    {
      window: "Day 0–7",
      phaseTitle: "Post-Service Baseline & Airflow Check",
      diySelfCheck:
        "Verify indoor unit water drainage after 48 hours of cooling and note thermostat drop speed (room should cool 3–4°C in 20 mins).",
      whyNow:
        "Most post-service drips or loose drain angles appear in the first 72 hours while the job is fresh in memory.",
      recommendedAction: "Save your service date and check the outdoor unit clearance (keep 1 ft unobstructed).",
      paidServiceNeeded: "No — DIY Check Only",
    },
    {
      window: "Day 15–45",
      phaseTitle: "Mid-Cycle Filter Rinse & Adjacent Air Quality",
      diySelfCheck:
        "Slide out and rinse the indoor mesh filter under tap water (takes 3 mins). Check if bathroom exhaust or bedroom ceiling fans are accumulating heavy dust.",
      whyNow:
        "Dust buildup cuts AC airflow by ~15% within 30 days and signals broader indoor dust/humidity load.",
      recommendedAction:
        "If bathroom exhaust or kitchen chimney grease is building up alongside dust, schedule a targeted deep clean.",
      paidServiceNeeded: "Optional Preventive Check",
      suggestedCoreCategory: "Bathroom / Kitchen Deep Cleaning",
    },
    {
      window: "Day 45–90",
      phaseTitle: "Pre-Season Coil & Water-Line Readiness",
      diySelfCheck:
        "Check for musty odor on startup or condensation on indoor vents. Inspect RO purifier taste/flow if hard water is common in your city.",
      whyNow:
        "Humidity shifts trigger mold in ducts and scaling in water appliances before peak breakdown season.",
      recommendedAction:
        "Only book a follow-up core service if cooling drops >20%, odor persists after filter wash, or adjacent appliance maintenance is due.",
      paidServiceNeeded: "Book Core Service Only If Triggered",
      suggestedCoreCategory: "Appliance / RO Maintenance",
    },
  ],
  "Deep Home Cleaning": [
    {
      window: "Day 0–7",
      phaseTitle: "High-Touch Surface & Grout Seal Check",
      diySelfCheck:
        "Ensure bathroom tile grout and kitchen backsplash stay dry after heavy water use; avoid harsh acid cleaners on newly scrubbed fittings.",
      whyNow:
        "Harsh daily chemicals strip protective shine within the first week after a professional deep clean.",
      recommendedAction: "Switch daily wipe-downs to mild pH-neutral cleaner to extend deep-clean results.",
      paidServiceNeeded: "No — DIY Check Only",
    },
    {
      window: "Day 15–45",
      phaseTitle: "Hidden Grease & Moisture Audit",
      diySelfCheck:
        "Run a paper towel along kitchen chimney baffle filters and check under sink traps for slow drips or damp smell.",
      whyNow:
        "Surface rooms stay clean, but kitchen exhausts and under-sink plumbing silently accumulate grease and moisture by Week 5.",
      recommendedAction:
        "If chimney suction drops or sink drains slowly, address it early before an urgent plumbing/appliance blockage.",
      paidServiceNeeded: "Optional Preventive Check",
      suggestedCoreCategory: "Chimney / Plumbing Check",
    },
    {
      window: "Day 45–90",
      phaseTitle: "Upholstery, Pest & AC Filter Refresh",
      diySelfCheck:
        "Vacuum sofa crevices and check balcony/kitchen corners for early ant or cockroach trails during weather changes.",
      whyNow:
        "At Day 60+, soft furnishings and AC filters hold allergens even when floors look spotless.",
      recommendedAction:
        "Only book Sofa/Carpet Cleaning, Pest Control, or AC Service if visual dust, odor, or pest signs appear.",
      paidServiceNeeded: "Book Core Service Only If Triggered",
      suggestedCoreCategory: "Sofa Cleaning / Pest Control",
    },
  ],
  "Plumbing & Bathroom Care": [
    {
      window: "Day 0–7",
      phaseTitle: "Pressure & Seal Verification",
      diySelfCheck:
        "Run full-pressure water for 2 minutes on repaired taps/joints and place a dry tissue underneath to confirm zero micro-seepage.",
      whyNow:
        "Micro-leaks under sinks or behind angle valves often go unnoticed until cabinet wood swells.",
      recommendedAction: "Wipe dry and confirm seal stability—no repeat visit needed if tissue stays dry.",
      paidServiceNeeded: "No — DIY Check Only",
    },
    {
      window: "Day 15–45",
      phaseTitle: "Aerator Descaling & Drain Flow Check",
      diySelfCheck:
        "Unscrew tap aerators and soak in vinegar for 15 minutes if flow splits; pour boiling water + baking soda down shower drains.",
      whyNow:
        "Hard-water mineral deposits in metro cities clog aerators within 30–45 days, mimicking low-pressure plumbing faults.",
      recommendedAction:
        "If drain stays sluggish or hard-water stains persist on glass/tiles, consider a bathroom descaling deep clean.",
      paidServiceNeeded: "Optional Preventive Check",
      suggestedCoreCategory: "Bathroom Deep Cleaning",
    },
    {
      window: "Day 45–90",
      phaseTitle: "Geyser, RO & Monsoon Seal Check",
      diySelfCheck:
        "Test geyser safety valve drip and check bathroom tile grout near wet zones for hairline cracks.",
      whyNow:
        "Seasonal water-temperature changes stress heating elements and wet-area waterproofing.",
      recommendedAction:
        "Book a core Appliance or Grout/Waterproofing check only if heating slows or damp patches appear.",
      paidServiceNeeded: "Book Core Service Only If Triggered",
      suggestedCoreCategory: "Geyser / Appliance Check",
    },
  ],
  "Appliance Maintenance": [
    {
      window: "Day 0–7",
      phaseTitle: "Post-Service Load & Noise Check",
      diySelfCheck:
        "Run one normal cycle (washing machine/dishwasher/RO) and listen for unusual vibration or error codes.",
      whyNow:
        "Confirms leveling and hose connections under real operating load.",
      recommendedAction: "Note the service date and warranty window for any replaced consumables.",
      paidServiceNeeded: "No — DIY Check Only",
    },
    {
      window: "Day 15–45",
      phaseTitle: "Inlet Mesh & Gasket Self-Clean",
      diySelfCheck:
        "Clean washing machine lint/coin trap and wipe rubber door gasket dry; check RO reject-water ratio.",
      whyNow:
        "80% of recurring foul odors and slow-fill errors come from clogged lint traps rather than mechanical failure.",
      recommendedAction: "Run an empty hot-water tub-clean cycle—no technician required.",
      paidServiceNeeded: "No — DIY Check Only",
    },
    {
      window: "Day 45–90",
      phaseTitle: "Adjacent Home Utility Readiness",
      diySelfCheck:
        "Check kitchen chimney oil collector and AC indoor filter dust—appliances in the same apartment share dust and power-surge exposure.",
      whyNow:
        "Preventive upkeep across adjacent appliances avoids emergency breakdowns and local-vendor guesswork.",
      recommendedAction:
        "Book an adjacent core service (AC, Chimney, or Deep Clean) only if self-check shows buildup.",
      paidServiceNeeded: "Book Core Service Only If Triggered",
      suggestedCoreCategory: "AC Service / Kitchen Deep Clean",
    },
  ],
};

export function generateMvpPlanHeuristic(
  anchorService: string,
  city: string,
  season: string,
  householdSetup: string
): MvpPlanResponse {
  const baseCheckpoints =
    SERVICE_PLANS[anchorService] ?? SERVICE_PLANS["AC Service / Repair"];

  const tailoredCheckpoints = baseCheckpoints.map((cp) => ({
    ...cp,
    whyNow: `${cp.whyNow} (${city} · ${season} context for ${householdSetup})`,
  }));

  return {
    anchorService,
    city,
    season,
    householdSetup,
    summaryNote: `Personalized 90-day customer-side care roadmap after your ${anchorService} in ${city} (${season}). Built strictly from your inputs—no discounts, no auto-booking, and DIY self-checks come before any service suggestion.`,
    checkpoints: tailoredCheckpoints,
    engineMode: "Domain Home-Care Planner (Zero-Config)",
  };
}
