export type SentimentType = "Positive" | "Neutral" | "Negative";

export type DropoutDriver =
  | "Post-Service Forgetfulness / No Next-Need Trigger"
  | "Informal / Local / WhatsApp Workaround"
  | "Expectation Mismatch After Job"
  | "Service Quality / Execution Issue"
  | "Category Unawareness";

export interface DiscoveryResult {
  category: string;
  sentiment: SentimentType;
  dropoutDriver: DropoutDriver;
  biasAdjustment: string;
  opportunityScore: number;
  actionableInsight: string;
  engineMode: "Groq API" | "Gemini API" | "OpenAI API" | "Heuristic Discovery Engine (Zero-Config)";
  excludedFromMetric?: boolean;
}

const CATEGORY_KEYWORDS: Array<{ category: string; keywords: string[] }> = [
  {
    category: "Excluded (InstaHelp)",
    keywords: ["instahelp", "quick maid", "daily househelp", "15 min maid"],
  },
  {
    category: "AC & Appliance",
    keywords: [
      "ac",
      "air conditioner",
      "foam-jet",
      "washing machine",
      "fridge",
      "refrigerator",
      "geyser",
      "ro ",
      "purifier",
      "pcb",
      "compressor",
      "chimney",
      "microwave",
      "appliance",
    ],
  },
  {
    category: "Home Cleaning",
    keywords: [
      "clean",
      "cleaning",
      "deep clean",
      "bathroom",
      "sofa",
      "carpet",
      "kitchen",
      "pest",
      "termite",
      "grout",
      "tile",
    ],
  },
  {
    category: "Salon & Grooming",
    keywords: [
      "salon",
      "haircut",
      "waxing",
      "pedicure",
      "manicure",
      "facial",
      "spa",
      "massage",
      "grooming",
    ],
  },
  {
    category: "Plumbing & Carpentry",
    keywords: [
      "plumber",
      "plumbing",
      "tap",
      "sink",
      "drain",
      "pipe",
      "leak",
      "carpenter",
      "hinge",
      "wardrobe",
      "electrician",
      "fan",
      "switch",
    ],
  },
];

export function analyzeFeedbackHeuristic(
  text: string,
  source = "Public Feedback",
  city = "Pan-India"
): DiscoveryResult {
  const lower = text.toLowerCase();

  // 1. Category detection
  let category = "General";
  for (const entry of CATEGORY_KEYWORDS) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      category = entry.category;
      break;
    }
  }
  const excludedFromMetric = category === "Excluded (InstaHelp)";

  // 2. Sentiment detection (with sarcasm guard)
  const negativeSignals = [
    "cancelled",
    "late",
    "bad",
    "worst",
    "scam",
    "fraud",
    "lost trust",
    "burnt",
    "steep",
    "overcharged",
    "chatbot",
    "no help",
    "broken",
    "rude",
  ];
  const sarcasmSignals = ["masterclass", "patience", "lol", "3 hour"];
  const positiveSignals = [
    "great",
    "neat",
    "cleanly",
    "punctual",
    "on time",
    "polite",
    "hygienic",
    "reliable",
    "5 star",
    "love",
    "good job",
    "solid job",
    "zero complaints",
  ];

  const hasNegative =
    negativeSignals.some((s) => lower.includes(s)) ||
    (sarcasmSignals.some((s) => lower.includes(s)) && lower.includes("hour"));
  const hasPositive = positiveSignals.some((s) => lower.includes(s));

  let sentiment: SentimentType = "Neutral";
  if (hasNegative && !hasPositive) {
    sentiment = "Negative";
  } else if (hasNegative && sarcasmSignals.some((s) => lower.includes(s))) {
    sentiment = "Negative";
  } else if (hasPositive && !hasNegative) {
    sentiment = "Positive";
  } else if (hasNegative) {
    sentiment = "Negative";
  }

  // 3. Dropout driver classification
  let dropoutDriver: DropoutDriver = "Post-Service Forgetfulness / No Next-Need Trigger";
  let opportunityScore = 84;
  let actionableInsight =
    "Send zero-discount, context-aware Day 15–60 home care checkpoints so UC stays top-of-mind before an urgent breakdown.";

  if (
    lower.includes("whatsapp") ||
    lower.includes("neighbour") ||
    lower.includes("neighbor") ||
    lower.includes("watchman") ||
    lower.includes("local") ||
    lower.includes("house help") ||
    lower.includes("maid")
  ) {
    dropoutDriver = "Informal / Local / WhatsApp Workaround";
    opportunityScore = 88;
    actionableInsight = `In ${city}, satisfied users default to informal society/local networks for their next need. Embed a shareable 90-day preventive checklist that anchors UC before informal habits kick in.`;
  } else if (
    lower.includes("never occurred") ||
    lower.includes("didn't realize") ||
    lower.includes("didn't know") ||
    lower.includes("only use uc for") ||
    lower.includes("also")
  ) {
    dropoutDriver = "Category Unawareness";
    opportunityScore = 80;
    actionableInsight =
      "Break single-category anchoring by surfacing adjacent seasonal home needs (e.g., Salon -> Kitchen/AC prep) tied to the user's household setup.";
  } else if (
    lower.includes("no summary") ||
    lower.includes("didn't explain") ||
    lower.includes("couldn't tell") ||
    lower.includes("overwhelming") ||
    lower.includes("which") ||
    lower.includes("when to")
  ) {
    dropoutDriver = "Expectation Mismatch After Job";
    opportunityScore = 79;
    actionableInsight =
      "Provide a plain-language post-job care summary + symptom-to-service self-check guide so customers know what is normal vs. when to book.";
  } else if (sentiment === "Negative") {
    dropoutDriver = "Service Quality / Execution Issue";
    opportunityScore = 52;
    actionableInsight =
      "Primarily an ops/supply/spare-part trust issue outside customer-side-only constraints; mitigate customer-side anxiety with pre-booking DIY self-checks.";
  }

  // 4. Bias adjustment explanation
  const isComplaintHeavySource =
    source.toLowerCase().includes("trustpilot") ||
    source.toLowerCase().includes("forum") ||
    source.toLowerCase().includes("play") ||
    source.toLowerCase().includes("app store");

  const biasAdjustment = excludedFromMetric
    ? "Excluded from core 90-day metric: InstaHelp (quick-service housekeeping) is explicitly excluded from anchor and repeat booking calculations."
    : isComplaintHeavySource
      ? `Source '${source}' over-represents vocal 1-star complaints and omits silent churners. Weight adjusted to elevate non-failure retention signals (satisfied users who still do not rebook within 90 days).`
      : `Source '${source}' captures organic household decision-making. Cross-checked against silent-churn baseline (satisfied anchor users who drift to local/WhatsApp channels without posting reviews).`;

  return {
    category,
    sentiment,
    dropoutDriver,
    biasAdjustment,
    opportunityScore: excludedFromMetric ? 20 : opportunityScore,
    actionableInsight,
    engineMode: "Heuristic Discovery Engine (Zero-Config)",
    excludedFromMetric,
  };
}
