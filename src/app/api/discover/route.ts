import { NextResponse } from "next/server";
import {
  analyzeFeedbackHeuristic,
  type DiscoveryResult,
} from "@/lib/discoveryEngine";
import { callOptionalLlmJson } from "@/lib/llmClient";

const SYSTEM_PROMPT = `You are an AI-Powered Discovery Engine for Urban Company's Consumer Growth Team.
Goal: Analyze public home-service feedback to uncover why customers do or do not book another core service within 90 days.
Hard rules:
- Quick-service housekeeping (InstaHelp) is excluded from core 90-day repeat metrics.
- Never propose discounts, coupons, memberships, pricing changes, or pro-side management changes.
- Explicitly account for negative-review selection bias and silent churners.
Return ONLY valid JSON with keys:
{
  "category": "AC & Appliance" | "Home Cleaning" | "Salon & Grooming" | "Plumbing & Carpentry" | "General" | "Excluded (InstaHelp)",
  "sentiment": "Positive" | "Neutral" | "Negative",
  "dropoutDriver": "Post-Service Forgetfulness / No Next-Need Trigger" | "Informal / Local / WhatsApp Workaround" | "Expectation Mismatch After Job" | "Service Quality / Execution Issue" | "Category Unawareness",
  "biasAdjustment": "string explaining how source bias and silent churn are accounted for",
  "opportunityScore": number (1-100),
  "actionableInsight": "string (customer-side only, zero discounts)",
  "excludedFromMetric": boolean
}`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      text?: string;
      source?: string;
      city?: string;
    };

    const text = body.text?.trim() ?? "";
    const source = body.source?.trim() || "Public Feedback";
    const city = body.city?.trim() || "Pan-India";

    if (text.length < 10) {
      return NextResponse.json(
        { error: "Please enter at least 10 characters of public feedback to analyze." },
        { status: 400 }
      );
    }

    const llmResult = await callOptionalLlmJson<Omit<DiscoveryResult, "engineMode">>(
      SYSTEM_PROMPT,
      `Source: ${source}\nCity: ${city}\nFeedback: ${text}`
    );

    if (llmResult.data && llmResult.provider) {
      return NextResponse.json({
        ...llmResult.data,
        engineMode: llmResult.provider,
      } satisfies DiscoveryResult);
    }

    const fallback = analyzeFeedbackHeuristic(text, source, city);
    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json(
      { error: "Failed to process discovery request." },
      { status: 500 }
    );
  }
}
