export interface SourceVolume {
  source: string;
  itemsAnalyzed: number;
  share: string;
  biasNote: string;
}

export interface GoldenSetItem {
  id: string;
  source: "Play Store" | "App Store" | "Reddit" | "Trustpilot" | "YouTube" | "Consumer Forum";
  snippet: string;
  humanLabel: {
    category: string;
    sentiment: "Positive" | "Neutral" | "Negative";
    dropoutDriver: string;
  };
  aiLabel: {
    category: string;
    sentiment: "Positive" | "Neutral" | "Negative";
    dropoutDriver: string;
  };
  match: boolean;
  failureReason?: string;
}

export interface HumanOverrideLog {
  id: string;
  title: string;
  aiOutput: string;
  humanCorrection: string;
  whyRejected: string;
  ruleUpdated: string;
}

export const SOURCE_VOLUMES: SourceVolume[] = [
  {
    source: "Google Play Store & Apple App Store (Public Reviews)",
    itemsAnalyzed: 180,
    share: "45%",
    biasNote: "Skews heavily toward 1-star operational complaints and 5-star quick praise; silent churners absent.",
  },
  {
    source: "Reddit Indian City Communities (r/india, r/bangalore, r/mumbai, r/gurgaon)",
    itemsAnalyzed: 110,
    share: "27.5%",
    biasNote: "Rich in non-failure switching stories (WhatsApp groups, local contacts) and category-specific trust.",
  },
  {
    source: "Trustpilot & Public Consumer Forums",
    itemsAnalyzed: 65,
    share: "16.2%",
    biasNote: "Extreme negative-selection bias; useful for isolating escalation triggers vs. routine drop-off.",
  },
  {
    source: "YouTube Home-Care Comments & UC Public Shareholder Letters",
    itemsAnalyzed: 45,
    share: "11.3%",
    biasNote: "Balances review negativity with macro NTV (~84% repeat) and household maintenance habits.",
  },
];

export const GOLDEN_SET_ITEMS: GoldenSetItem[] = [
  {
    id: "GS-01",
    source: "Reddit",
    snippet: "Used UC for AC service in April, guy was great. When kitchen sink leaked in June I just asked my society WhatsApp group.",
    humanLabel: {
      category: "AC & Appliance",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "AC & Appliance",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
  {
    id: "GS-02",
    source: "Play Store",
    snippet: "Deep cleaning team did a solid job on bathroom tiles. Haven't needed anything else yet so haven't opened the app in 2 months.",
    humanLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
  {
    id: "GS-03",
    source: "Trustpilot",
    snippet: "Technician claimed my AC compressor PCB was dead and quoted a huge part replacement. Went to LG directly instead.",
    humanLabel: {
      category: "AC & Appliance",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    aiLabel: {
      category: "AC & Appliance",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    match: true,
  },
  {
    id: "GS-04",
    source: "Reddit",
    snippet: "I use UC religiously for salon at home every month, never occurred to me to book their carpenter or plumber.",
    humanLabel: {
      category: "Salon & Grooming",
      sentiment: "Positive",
      dropoutDriver: "Category Unawareness",
    },
    aiLabel: {
      category: "Salon & Grooming",
      sentiment: "Positive",
      dropoutDriver: "Category Unawareness",
    },
    match: true,
  },
  {
    id: "GS-05",
    source: "App Store",
    snippet: "Booked electrician for fan installation. Smooth experience. Next week needed geyser check and called our building watchman's contact.",
    humanLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Positive",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    aiLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Positive",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    match: true,
  },
  {
    id: "GS-06",
    source: "YouTube",
    snippet: "Honestly after watching this cleaning vlog I realized we only book deep cleaning right before Diwali, rest of the year we manage with house help.",
    humanLabel: {
      category: "Home Cleaning",
      sentiment: "Neutral",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Neutral",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    match: true,
  },
  {
    id: "GS-07",
    source: "Play Store",
    snippet: "Great job on the sofa shampooing! 5 stars! Would be nice if the app reminded me when to do it again lol.",
    humanLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
  {
    id: "GS-08",
    source: "Consumer Forum",
    snippet: "Booked a plumber, he cancelled 15 minutes before slot. Chatbot gave no human help.",
    humanLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    aiLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    match: true,
  },
  {
    id: "GS-09",
    source: "Reddit",
    snippet: "5 stars to UC for turning a 20 min tap fix into a 3 hour masterclass in patience. Just called my local guy next time.",
    humanLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    aiLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Positive",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    match: false,
    failureReason: "AI missed sarcasm ('5 stars... masterclass in patience') and mislabelled sentiment as Positive.",
  },
  {
    id: "GS-10",
    source: "Play Store",
    snippet: "After washing machine repair, technician left without explaining if the inlet pipe needed replacement next month.",
    humanLabel: {
      category: "AC & Appliance",
      sentiment: "Neutral",
      dropoutDriver: "Expectation Mismatch After Job",
    },
    aiLabel: {
      category: "AC & Appliance",
      sentiment: "Neutral",
      dropoutDriver: "Expectation Mismatch After Job",
    },
    match: true,
  },
  {
    id: "GS-11",
    source: "Reddit",
    snippet: "I book UC for my parents in Pune from Bangalore. Super reliable for salon and cleaning.",
    humanLabel: {
      category: "General",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Salon & Grooming",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: false,
    failureReason: "Snippet mentioned both salon and cleaning; AI collapsed multi-category praise into Salon & Grooming.",
  },
  {
    id: "GS-12",
    source: "App Store",
    snippet: "Not sure whether I need full kitchen deep clean or just chimney service—the menu feels overwhelming so I closed the app.",
    humanLabel: {
      category: "Home Cleaning",
      sentiment: "Neutral",
      dropoutDriver: "Expectation Mismatch After Job",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Neutral",
      dropoutDriver: "Expectation Mismatch After Job",
    },
    match: true,
  },
  {
    id: "GS-13",
    source: "YouTube",
    snippet: "AC cooling dropped again after 40 days—turns out drain pipe needed a simple flush I could've checked myself.",
    humanLabel: {
      category: "AC & Appliance",
      sentiment: "Neutral",
      dropoutDriver: "Expectation Mismatch After Job",
    },
    aiLabel: {
      category: "AC & Appliance",
      sentiment: "Neutral",
      dropoutDriver: "Expectation Mismatch After Job",
    },
    match: true,
  },
  {
    id: "GS-14",
    source: "Trustpilot",
    snippet: "Quick maid service InstaHelp was late twice, won't use quick housekeeping again.",
    humanLabel: {
      category: "Excluded (InstaHelp)",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Negative",
      dropoutDriver: "Service Quality / Execution Issue",
    },
    match: false,
    failureReason: "AI failed to exclude InstaHelp (quick-service housekeeping) from core Home Cleaning category.",
  },
  {
    id: "GS-15",
    source: "Reddit",
    snippet: "Local electrician charges half and comes in 20 mins, so I only use UC when I'm new in a city.",
    humanLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Neutral",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    aiLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Neutral",
      dropoutDriver: "Informal / Local / WhatsApp Workaround",
    },
    match: true,
  },
  {
    id: "GS-16",
    source: "Play Store",
    snippet: "Haircut at home was super hygienic. Booked pedicure 3 weeks later too.",
    humanLabel: {
      category: "Salon & Grooming",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Salon & Grooming",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
  {
    id: "GS-17",
    source: "Reddit",
    snippet: "Did termite treatment 2 months ago. Zero issues, just waiting for monsoon to see if we need bathroom waterproofing.",
    humanLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
  {
    id: "GS-18",
    source: "Consumer Forum",
    snippet: "RO water purifier filter change took 45 mins, clean work. Didn't realize UC also sells Native RO filters.",
    humanLabel: {
      category: "AC & Appliance",
      sentiment: "Positive",
      dropoutDriver: "Category Unawareness",
    },
    aiLabel: {
      category: "AC & Appliance",
      sentiment: "Positive",
      dropoutDriver: "Category Unawareness",
    },
    match: true,
  },
  {
    id: "GS-19",
    source: "App Store",
    snippet: "Carpenter fixed wardrobe hinge cleanly. Haven't needed another carpenter since.",
    humanLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Plumbing & Electrical",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
  {
    id: "GS-20",
    source: "Reddit",
    snippet: "Honestly nothing went wrong with my UC cleaning, I just forgot I had the app installed until my friend mentioned it.",
    humanLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    aiLabel: {
      category: "Home Cleaning",
      sentiment: "Positive",
      dropoutDriver: "Post-Service Forgetfulness / No Next-Need Trigger",
    },
    match: true,
  },
];

export const HUMAN_OVERRIDES: HumanOverrideLog[] = [
  {
    id: "OVR-01",
    title: "Rejected AI's 'Price & Discount' Hypothesis on Non-Repeaters",
    aiOutput:
      "Initial LLM clustering ranked 'High Pricing / Need Coupons' as the #1 driver of 90-day churn across 400 public posts.",
    humanCorrection:
      "Re-weighted by non-failure posts and cross-checked with N=6 interviews; re-classified pricing complaints under 'Local Workaround / Value Clarity' and elevated 'Post-Service Forgetfulness' to #1.",
    whyRejected:
      "Public complaint forums over-index on price shock for emergency repairs, and discounting violates hard project constraints. Interviews showed satisfied users didn't leave over price—they simply had no trigger.",
    ruleUpdated:
      "Added explicit constraint filter & separated 'Service Quality / Pricing Ops' from 'Customer-Side Continuity Levers' in the Opportunity Matrix.",
  },
  {
    id: "OVR-02",
    title: "Filtered Out InstaHelp (Quick-Service Housekeeping) Contamination",
    aiOutput:
      "Engine grouped 14 negative reviews about 'daily maid / InstaHelp' into core Home Cleaning 90-day churn.",
    humanCorrection:
      "Tagged InstaHelp mentions as `Excluded (InstaHelp)` per the exact business metric definition.",
    whyRejected:
      "The strategic metric explicitly excludes quick-service housekeeping (InstaHelp) from anchor and repeat counts; including it distorted cleaning opportunity scores.",
    ruleUpdated:
      "Added keyword exclusion list (`instahelp`, `quick maid`, `daily househelp`) in the discovery pre-classifier.",
  },
  {
    id: "OVR-03",
    title: "Corrected Sarcastic 5-Star Reviews Misread as Positive Loyalty",
    aiOutput:
      "Sentiment model labelled '5 stars for turning a 20 min tap fix into a 3 hour masterclass' as Positive.",
    humanCorrection:
      "Overrode sentiment to Negative and tagged as `Service Quality / Execution Issue`.",
    whyRejected:
      "Lexical positivity ('5 stars', 'masterclass') fooled naive sentiment scoring, inflating positive retention signals.",
    ruleUpdated:
      "Added sarcasm/contrast detection heuristic checking for time-delay irony (`hours`, `waiting`, `patience`) alongside praise words.",
  },
];
