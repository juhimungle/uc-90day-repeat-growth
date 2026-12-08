export interface MetricNode {
  id: string;
  stage: string;
  title: string;
  customerSideInfluence: "High" | "Medium-High" | "Out of Scope";
  measurableVia: string;
  description: string;
  leakageMechanism: string;
}

export interface OpportunityArea {
  id: string;
  title: string;
  score: number;
  estimatedShareOfChurn: string;
  customerSideLeverage: "High" | "Medium" | "Low (Ops/Supply)";
  summary: string;
  evidenceSignal: string;
  selectedForMvp: boolean;
}

export interface InterviewRecord {
  id: string;
  persona: string;
  city: string;
  anchorCategory: string;
  lifetimeBookings: number;
  repeatedWithin90Days: boolean;
  keyQuote: string;
  behaviorPattern: string;
}

export interface SuccessMetric {
  type: "North Star" | "Leading Indicator" | "Guardrail" | "Agent / AI Eval";
  name: string;
  definition: string;
  rationale: string;
}

export interface RiskItem {
  id: string;
  risk: string;
  severity: "High" | "Medium";
  likelihood: "High" | "Medium" | "Low";
  mitigation: string;
}

export interface UserTestIteration {
  userLabel: string;
  segment: string;
  taskAttempted: string;
  observation: string;
  v1Change: string;
}

export const PROJECT_META = {
  program: "NextLeap Product Manager Fellowship — Graduation Project",
  cohort: "Nov 2026",
  role: "Product Manager, Consumer Growth Team (Urban Company)",
  deadline: "13 December 2026, 3:59:00 PM IST",
  northStarGoal:
    "Increase the percentage of customers who complete another booking (in any category) within 90 days of an anchor booking.",
  anchorDefinition:
    "First completed core-category booking in a chosen month (counted once per customer). Excludes Quick-service housekeeping (InstaHelp), redos, warranty claims, and refunded bookings.",
  businessContext:
    "Repeat customers drive ~84% of Urban Company's net transaction value, making 90-day post-anchor retention the primary compounding growth engine.",
  hardConstraints: [
    "No discounts, coupons, or memberships",
    "No pricing changes",
    "No changes to service professional earnings or management",
    "Solution must work strictly from the customer's side",
    "No scraping of logged-in Urban Company pages or app",
    "MVP must NOT book services, message UC/pros, or act on a customer's account",
  ],
};

export const METRIC_DECOMPOSITION: MetricNode[] = [
  {
    id: "stage-1",
    stage: "Step 1 · Day 0–7",
    title: "Post-Service Closure & Expectation Clarity",
    customerSideInfluence: "High",
    measurableVia: "Customer post-job survey & self-reported clarity on maintenance interval",
    description:
      "After the professional leaves, does the customer know what was inspected/fixed, what normal post-service behavior looks like, and when the next preventive check is due?",
    leakageMechanism:
      "Bookings end as a closed receipt. Customers feel 'job done, forget it' with zero structured home-care memory.",
  },
  {
    id: "stage-2",
    stage: "Step 2 · Day 8–60",
    title: "Proactive Need Recognition (Before Emergency)",
    customerSideInfluence: "Medium-High",
    measurableVia: "User-reported trigger awareness & seasonal check-in completion",
    description:
      "Households experience small wear-and-tear or seasonal shifts (pre-monsoon AC drain, bathroom grout, kitchen exhaust) that rarely feel urgent until something breaks.",
    leakageMechanism:
      "Reactive mindset: users wait for a breakdown, by which time urgency pushes them to the nearest local vendor.",
  },
  {
    id: "stage-3",
    stage: "Step 3 · At Need Trigger",
    title: "Channel Recall vs. Informal Workarounds",
    customerSideInfluence: "High",
    measurableVia: "Share of subsequent household needs routed to UC vs. society WhatsApp / local contacts",
    description:
      "Even when nothing went wrong on the anchor booking, customers default to apartment WhatsApp groups, neighbours, or regular maids for adjacent needs.",
    leakageMechanism:
      "Single-category anchoring: 'I used UC for AC, not for plumbing/cleaning'—plus friction mapping a symptom to a SKU.",
  },
  {
    id: "stage-4",
    stage: "Step 4 · Day 1–90",
    title: "Frictionless Re-Entry to Core Booking",
    customerSideInfluence: "High",
    measurableVia: "Time from need realization to confident service selection (excl. InstaHelp/redos/refunds)",
    description:
      "Customer confidently identifies the right core service without guesswork or spare-part anxiety and completes a non-refunded follow-up booking.",
    leakageMechanism:
      "Decision fatigue and fear of over-diagnosis cause users to postpone or abandon before checkout.",
  },
];

export const OPPORTUNITY_MATRIX: OpportunityArea[] = [
  {
    id: "opp-1",
    title: "Post-Service Continuity & Next-Need Trigger Gap",
    score: 89,
    estimatedShareOfChurn: "~42% of non-failure 90-day drop-off",
    customerSideLeverage: "High",
    summary:
      "Customers who had a smooth anchor booking simply have no structured post-service care plan or seasonal trigger, so they forget UC until an urgent breakdown sends them to local WhatsApp referrals.",
    evidenceSignal:
      "Validated in 4/6 interviews and Reddit household threads where satisfied users defaulted to neighbours/local vendors for their next need.",
    selectedForMvp: true,
  },
  {
    id: "opp-2",
    title: "Single-Category Anchoring (Adjacency Blindness)",
    score: 78,
    estimatedShareOfChurn: "~26% of non-repeaters",
    customerSideLeverage: "High",
    summary:
      "Users mentally bucket UC as 'the AC app' or 'the salon app' and don't connect adjacent home maintenance needs within the 90-day window.",
    evidenceSignal:
      "Play Store & Reddit users frequently praised one category while mentioning they hired local help for another in the same month.",
    selectedForMvp: true,
  },
  {
    id: "opp-3",
    title: "Symptom-to-Service & Scope Uncertainty",
    score: 71,
    estimatedShareOfChurn: "~18% of drop-offs",
    customerSideLeverage: "Medium",
    summary:
      "Before booking repairs or deep cleans, customers are unsure what self-checks to run first or which exact service tier fits their symptom.",
    evidenceSignal:
      "High volume of Trustpilot/Reddit discussions around unexpected add-ons and confusion over what a standard inspection covers.",
    selectedForMvp: false,
  },
  {
    id: "opp-4",
    title: "Technician Quality, Cancellations & Support Ops",
    score: 54,
    estimatedShareOfChurn: "~14% (loudest in public reviews)",
    customerSideLeverage: "Low (Ops/Supply)",
    summary:
      "Slot cancellations, spare-part disputes, and chatbot support frustrations dominate 1-star public reviews, but require supply/ops/pro-management changes outside project constraints.",
    evidenceSignal:
      "Over-represented in Trustpilot & Play Store 1-star reviews; explicitly deprioritized due to customer-side-only constraint.",
    selectedForMvp: false,
  },
];

export const USER_INTERVIEWS: InterviewRecord[] = [
  {
    id: "R1",
    persona: "Working Couple (Renters, 2BHK)",
    city: "Bengaluru",
    anchorCategory: "AC Foam-Jet Service",
    lifetimeBookings: 2,
    repeatedWithin90Days: false,
    keyQuote:
      "The AC guy was super neat and on time. Three weeks later our bathroom drain clogged, and I just asked our society WhatsApp group—didn't even think to open UC.",
    behaviorPattern: "Reactive · High satisfaction, zero post-service recall",
  },
  {
    id: "R2",
    persona: "Busy Product Analyst (Solo Renter)",
    city: "Mumbai",
    anchorCategory: "Bathroom Deep Cleaning",
    lifetimeBookings: 5,
    repeatedWithin90Days: true,
    keyQuote:
      "I repeat deep cleaning every 6–8 weeks because I can see the grime build up. For appliances though, I never know when a checkup is actually needed.",
    behaviorPattern: "Visual-cue repeater in cleaning; blind in appliance care",
  },
  {
    id: "R3",
    persona: "Family Household with Elderly Parents",
    city: "Gurugram",
    anchorCategory: "Plumbing & Tap Repair",
    lifetimeBookings: 3,
    repeatedWithin90Days: false,
    keyQuote:
      "Nothing went wrong with the plumber. We just had a geyser issue a month later and my dad called the neighbourhood electrician he has had on speed dial for 10 years.",
    behaviorPattern: "Avoided/Delegated · Local habit wins when no reminder exists",
  },
  {
    id: "R4",
    persona: "Working Mother (3BHK Owner)",
    city: "Pune",
    anchorCategory: "Salon at Home",
    lifetimeBookings: 9,
    repeatedWithin90Days: true,
    keyQuote:
      "Salon is on a 4-week personal clock for me. Once I trusted the hygiene, I also booked chimney cleaning before Diwali because I remembered it from a checklist.",
    behaviorPattern: "Planned · Personal calendar triggers cross-category repeat",
  },
  {
    id: "R5",
    persona: "Tech Consultant (2BHK Renter)",
    city: "Hyderabad",
    anchorCategory: "Washing Machine Check",
    lifetimeBookings: 1,
    repeatedWithin90Days: false,
    keyQuote:
      "The booking itself was fine. After he left, there was no summary of what he checked or when to clean the inlet filter next, so I forgot about UC.",
    behaviorPattern: "One-and-done · Missing post-job care memory",
  },
  {
    id: "R6",
    persona: "Dual-Income Household (Pets)",
    city: "Delhi NCR",
    anchorCategory: "Sofa & Carpet Cleaning",
    lifetimeBookings: 4,
    repeatedWithin90Days: true,
    keyQuote:
      "With a dog at home, sofa cleaning is planned every quarter. Having a simple seasonal checklist helps us bundle AC and pest control before summer.",
    behaviorPattern: "Planned · Household-context triggers drive multi-category repeat",
  },
];

export const RESEARCH_EVOLUTION = [
  {
    stage: "1. Business Metric",
    takeaway:
      "90-day repeat rate excludes InstaHelp, redos, warranty claims, and refunds. Repeat users drive ~84% of NTV.",
  },
  {
    stage: "2. Product Outcomes",
    takeaway:
      "Customer-side levers sit in post-service clarity, proactive need recognition, and UC recall at the moment a household need emerges.",
  },
  {
    stage: "3. AI Discovery Engine",
    takeaway:
      "Public reviews screamed 'spare-part upsell & support bots', but bias adjustment revealed a massive silent gap: users with good experiences still leaked to local WhatsApp groups.",
  },
  {
    stage: "4. Primary Research (N=6)",
    takeaway:
      "Challenged the review bias: 3/3 non-repeaters had NO service complaint. They simply lacked a post-job care rhythm and defaulted to local contacts when a new need arose.",
  },
  {
    stage: "5. Problem Definition",
    takeaway:
      "Target urban working households (1–3 bookings) in Days 7–75 post-anchor. Root cause: UC ends at payment instead of providing a personalized 90-day home care & self-check guide.",
  },
];

export const SUCCESS_METRICS: SuccessMetric[] = [
  {
    type: "North Star",
    name: "90-Day Core Repeat Booking Rate",
    definition:
      "% of anchor-booking customers who complete >=1 subsequent non-refunded, non-redo, non-warranty booking (excl. InstaHelp) within 90 days.",
    rationale: "Directly measures the strategic company goal.",
  },
  {
    type: "Leading Indicator",
    name: "Care Plan Adoption & Day-30 Check-In Rate",
    definition:
      "% of anchor-completing users who generate a 90-day home-care roadmap and complete at least one self-check milestone by Day 30.",
    rationale:
      "Measures whether users actively build a post-service care habit before their next need arises.",
  },
  {
    type: "Leading Indicator",
    name: "Cross-Category Need Mapping Rate",
    definition:
      "% of active roadmap users who explore or shortlist an adjacent core category (e.g., AC -> Deep Clean) within 60 days.",
    rationale:
      "Validates reduction in single-category anchoring without relying on discounts.",
  },
  {
    type: "Agent / AI Eval",
    name: "Right-Tool / Right-Moment Precision",
    definition:
      "Human-audited % of AI recommendations that match the user's household setup, city/season, and actual elapsed days since anchor service.",
    rationale:
      "Ensures the AI planner surfaces a DIY self-check vs. maintenance checkpoint vs. service suggestion at the contextually right moment.",
  },
  {
    type: "Guardrail",
    name: "Anti-Over-Nudging / Unnecessary Service Rate",
    definition:
      "% of roadmap items flagged by users as 'not relevant / too soon' AND % of recommendations that skip a DIY self-check when a DIY fix suffices.",
    rationale:
      "Proves the solution is not pushing customers toward services they do not need, preserving long-term trust.",
  },
];

export const RISKS_AND_MITIGATIONS: RiskItem[] = [
  {
    id: "risk-1",
    risk: "Notification / Checklist Fatigue (Users ignore 90-day roadmaps after Day 3)",
    severity: "High",
    likelihood: "High",
    mitigation:
      "Anchor checkpoints strictly to real household triggers (e.g., monsoon humidity, 45-day filter dust) and start with quick 2-minute DIY self-checks rather than generic reminders.",
  },
  {
    id: "risk-2",
    risk: "Perceived as 'Pushy Upselling' of unnecessary Urban Company services",
    severity: "High",
    likelihood: "Medium",
    mitigation:
      "Mandatory 'Self-Check First' rule in every roadmap stage: tell users when they do NOT need a paid service yet, building high-trust authority.",
  },
  {
    id: "risk-3",
    risk: "Cold-Start Context Gap (User enters minimal household details)",
    severity: "Medium",
    likelihood: "High",
    mitigation:
      "Require only 3 low-friction inputs (Anchor Service, City/Season, Home Type) and infer sensible defaults with editable tags.",
  },
  {
    id: "risk-4",
    risk: "Mismatch Between AI Advice and Actual Appliance/Home Condition",
    severity: "Medium",
    likelihood: "Medium",
    mitigation:
      "Frame all outputs as preventive guidance and symptom checklists—never technical diagnoses—and never automate bookings or pro messaging.",
  },
];

export const MVP_USER_TESTING: UserTestIteration[] = [
  {
    userLabel: "Test User 1 (R1 · Bengaluru, 2BHK)",
    segment: "Non-repeater after AC Service",
    taskAttempted: "Generated a 90-day plan after AC Foam-Jet service in monsoon transition.",
    observation:
      "Liked the Day 14 drain-pipe self-check and Day 45 bathroom exhaust/grout reminder, but initially thought the timeline looked like an ad.",
    v1Change:
      "Added explicit 'DIY First — No Paid Service Needed Yet' badges on Day 0–30 checkpoints so trust comes before service suggestions.",
  },
  {
    userLabel: "Test User 2 (R3 · Gurugram, Family Home)",
    segment: "Non-repeater after Plumbing Repair",
    taskAttempted: "Tested roadmap for independent home with elderly parents.",
    observation:
      "Found the seasonal geyser & RO filter check relevant, but wanted a concise shareable summary for family members on WhatsApp.",
    v1Change:
      "Added a 1-click 'Copy 90-Day Checklist' button so users can share or save the plan in their own household chat.",
  },
  {
    userLabel: "Test User 3 (R5 · Hyderabad, 2BHK Renter)",
    segment: "1-time user after Appliance Check",
    taskAttempted: "Generated post-service roadmap for Washing Machine check.",
    observation:
      "Wanted to know *why* a Day 45–60 check matters (e.g., hard-water scaling) rather than just seeing a date.",
    v1Change:
      "Added a concise 'Why This Matters Now' trigger explanation to every Day 1–90 milestone card.",
  },
];
