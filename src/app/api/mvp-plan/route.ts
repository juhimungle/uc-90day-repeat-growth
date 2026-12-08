import { NextResponse } from "next/server";
import {
  generateMvpPlanHeuristic,
  type MvpPlanResponse,
} from "@/lib/mvpPlanner";
import { callOptionalLlmJson } from "@/lib/llmClient";

const SYSTEM_PROMPT = `You are a Customer-Side 90-Day Home Care & Need-Trigger Planner for Urban Company customers.
Hard constraints:
- Do NOT offer discounts, coupons, or memberships.
- Do NOT book services, message professionals, or act on any customer account.
- Prioritize DIY self-checks FIRST before suggesting any paid core service.
Return ONLY valid JSON matching:
{
  "summaryNote": "string",
  "checkpoints": [
    {
      "window": "Day 0–7" | "Day 15–45" | "Day 45–90",
      "phaseTitle": "string",
      "diySelfCheck": "string",
      "whyNow": "string",
      "recommendedAction": "string",
      "paidServiceNeeded": "No — DIY Check Only" | "Optional Preventive Check" | "Book Core Service Only If Triggered",
      "suggestedCoreCategory": "optional string"
    }
  ]
}`;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      anchorService?: string;
      city?: string;
      season?: string;
      householdSetup?: string;
    };

    const anchorService = body.anchorService?.trim() || "AC Service / Repair";
    const city = body.city?.trim() || "Bengaluru";
    const season = body.season?.trim() || "Pre-Monsoon / Humid";
    const householdSetup = body.householdSetup?.trim() || "2BHK Apartment (Working Couple)";

    const llmResult = await callOptionalLlmJson<{
      summaryNote: string;
      checkpoints: MvpPlanResponse["checkpoints"];
    }>(
      SYSTEM_PROMPT,
      `Anchor Service: ${anchorService}\nCity: ${city}\nSeason: ${season}\nHousehold: ${householdSetup}`
    );

    if (
      llmResult.data &&
      llmResult.provider &&
      Array.isArray(llmResult.data.checkpoints) &&
      llmResult.data.checkpoints.length > 0
    ) {
      return NextResponse.json({
        anchorService,
        city,
        season,
        householdSetup,
        summaryNote: llmResult.data.summaryNote,
        checkpoints: llmResult.data.checkpoints,
        engineMode: llmResult.provider,
      } satisfies MvpPlanResponse);
    }

    const fallback = generateMvpPlanHeuristic(
      anchorService,
      city,
      season,
      householdSetup
    );
    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json(
      { error: "Failed to generate 90-day home care roadmap." },
      { status: 500 }
    );
  }
}
