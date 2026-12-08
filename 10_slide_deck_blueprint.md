# 10-Slide Presentation Deck Blueprint (`NL_UrbanCompany.pdf`)

> **Strict Deck Compliance Checklist (from Project Brief):**
> - **Fellow's Name:** DO NOT include anywhere in the deck.
> - **Slide Count:** 10 slides maximum (including title slide, if used).
> - **Slide Titles:** Every slide title MUST state the key message/takeaway (never generic titles like "Problem" or "Research").
> - **Minimum Font Sizes:** `14pt` (Google Slides / PPT) · `26px` (Figma 1920x1080) · `22px` (Canva 1920x1080).
> - **Accessibility & Colors:** High-contrast, color-blind-safe palette (Slate `#0F172A`, Cobalt `#1D4ED8`, Teal `#0F766E`, Amber `#B45309`).
> - **File Rules:** PDF `< 40 MB`, named `NL_UrbanCompany.pdf`, all artifact hyperlinks set to **Anyone with the link can view**.
> - **Deadline:** **13 December 2026, 3:59:00 PM IST**.

---

## Slide 1 — Title & Strategic Context
**Slide Title:** **84% of Urban Company's NTV Relies on Repeat Users—Yet Satisfied Customers Quietly Drop Off Within 90 Days**
- **Role:** Product Manager, Consumer Growth Team (Urban Company)
- **North Star Goal:** Increase % of anchor customers completing another core booking within 90 days (excl. InstaHelp, redos, warranty claims, refunds).
- **Hard Guardrails:** Zero discounts/coupons/memberships, zero pricing changes, zero pro-side ops/payout changes. Customer-side solution only.
- **Links:** `[Live AI Discovery Engine & MVP (Vercel URL)]` · `[AI Evidence Log (Google Doc URL)]`

---

## Slide 2 — Business Metric Decomposition (Part 2)
**Slide Title:** **90-Day Repeat Rate Hinges on 4 Customer-Side Steps—Only 2 Are Currently Supported Post-Booking**
- **Metric Tree:**
  1. **Step 1 (Day 0–7): Post-Service Closure & Expectation Clarity** *(High Customer Leverage)* — Knowing what was checked and when next upkeep is due.
  2. **Step 2 (Day 8–60): Proactive Need Recognition** *(Med-High Leverage)* — Spotting seasonal/preventive wear before an emergency breakdown.
  3. **Step 3 (At Need Trigger): Channel Recall vs. Informal Workarounds** *(High Leverage)* — Choosing UC over society WhatsApp groups or local contacts.
  4. **Step 4 (Day 1–90): Frictionless Core Re-Entry** *(High Leverage)* — Mapping a household symptom to the right SKU without uncertainty.
- **Out of Scope:** InstaHelp, redos/warranties/refunds, pro supply/payouts, and pricing levers.

---

## Slide 3 — How the AI Discovery Engine Works (Part 1 — 1-Slide Explanation)
**Slide Title:** **Our AI Discovery Engine Analyzes 400+ Public Posts While Correcting for Negative Bias and Silent Churn**
- **Architecture:** Next.js API (`/api/discover`) powered by Groq (`llama-3.3-70b-versatile`) with a deterministic zero-config heuristic fallback.
- **Permitted Public Sources:** Play Store & App Store reviews (45%), Reddit Indian city threads (27.5%), Trustpilot & forums (16.2%), YouTube & UC Shareholder Letters (11.3%). Zero logged-in UC scraping.
- **Bias Mitigation:**
  - *Negative-Review Bias:* Stratified weighting against Reddit household threads so 1-star ops/pricing rants don't mask non-failure churn.
  - *Silent Churners:* Isolated "ambient switching" cues (WhatsApp groups, watchman/local contacts) where nothing went wrong on the anchor job.
- **Live Test Link:** `[Link to Live AI Discovery Engine]`

---

## Slide 4 — Discovery Engine Findings & Opportunity Matrix (Part 1)
**Slide Title:** **Post-Service Forgetfulness & Single-Category Anchoring Account for ~68% of Customer-Side 90-Day Drop-Off**
- **Opportunity Comparison Matrix:**
  1. **Post-Service Continuity & Next-Need Trigger Gap — Score: 89/100** *(~42% of non-failure drop-off · High Leverage — Selected)*
  2. **Single-Category Anchoring (Adjacency Blindness) — Score: 78/100** *(~26% of non-repeaters · High Leverage — Selected)*
  3. **Symptom-to-Service & Scope Uncertainty — Score: 71/100** *(~18% of drop-offs · Medium Leverage)*
  4. **Technician Quality & Support Ops — Score: 54/100** *(~14%, loudest in 1-star reviews · Low Customer-Side Leverage — Deprioritized)*
- **Validation:** 17/20 Golden Set agreement (85%) with 3 documented human overrides (see AI Evidence Log).

---

## Slide 5 — Primary User Research (Part 3)
**Slide Title:** **Primary Interviews (N=6) Proved Non-Repeaters Had 5-Star Anchor Jobs—They Simply Lacked a Care Trigger**
- **Methodology:** Semi-structured interviews with 6 metro customers (completed UC booking in last 6 months; 3 repeaters, 3 non-repeaters; lifetime bookings 1–9; across AC, Cleaning, Salon, Plumbing, Appliances; zero PII collected).
- **What Challenged AI Discovery:** Public reviews over-indexed on spare-part anger, but 3/3 non-repeaters had **zero service complaints**.
- **Key Quotes & Patterns:**
  - *"AC guy was super neat... 3 weeks later sink choked, I asked our society WhatsApp group."* (R1, Bengaluru, 2 bookings)
  - *"No summary of what he checked or when to clean the filter next, so I forgot."* (R5, Hyderabad, 1 booking)

---

## Slide 6 — Target Segment, Root Cause & Problem Definition (Part 4)
**Slide Title:** **Urban Working Households Drop Off in Days 7–75 Because UC Ends at Payment Instead of Starting a Care Cycle**
- **Evolution:** `Business Metric -> Product Outcomes -> AI Discovery -> Primary Research -> Problem Definition`
- **Target Segment:** Metro/Tier-1 urban working households (1–3 lifetime bookings) with a satisfactory anchor booking in AC, Appliance, or Deep Cleaning.
- **Root Cause:** UC treats job completion as a closed transaction, leaving users with no personalized maintenance memory, no DIY self-check triggers, and high effort to map household symptoms to UC core services.
- **Workarounds:** Society WhatsApp groups, watchman/local contacts, or reactive emergency repairs.
- **Rejected Shallow Framing:** Not *"bad experience"* and not *"needs a discount"*.

---

## Slide 7 — Solution Rationale: 90-Day Home Care & Need-Trigger Planner (Part 5)
**Slide Title:** **A DIY-First 90-Day Home Care Roadmap Builds Trust and Recall Without Discounts or Pushy Upsells**
- **Solution Concept:** Standalone customer-side AI assistant (`/api/mvp-plan`) that turns a completed anchor service into a personalized Day 1–90 timeline.
- **3-Phase Structure:**
  - **Day 0–7:** Post-service baseline & 2-min DIY verification (*No Paid Service Needed*).
  - **Day 15–45:** Mid-cycle self-check + adjacent seasonal cues (*Optional Preventive Check*).
  - **Day 45–90:** Pre-breakdown readiness (*Book Core Service Only If Triggered*).
- **Compliance:** Works purely from user inputs & public knowledge; never books, messages, scrapes, or acts on user accounts.

---

## Slide 8 — Deployed MVP & User Testing Iterations (Parts 5 & 6)
**Slide Title:** **Testing the Live MVP with 3 Target Users Shifted Our Design to "DIY First" Badges and Shareable Checklists**
- **Deployed MVP Link:** `[Live Vercel MVP URL]`
- **User Testing Learnings (N=3):**
  1. **R1 (Bengaluru, 2BHK):** Liked Day 14 drain check, but initially feared timeline was an ad -> **Shipped:** Explicit *"No — DIY Check Only"* badges on early checkpoints.
  2. **R3 (Gurugram, Family Home):** Wanted to share seasonal reminders with parents -> **Shipped:** 1-click *"Copy 90-Day Checklist"* button.
  3. **R5 (Hyderabad, Renter):** Needed to know *why* a Day 45 check mattered -> **Shipped:** *"Why This Matters Now"* trigger explanation per card.

---

## Slide 9 — Success Metrics & AI Evaluation Guardrails (Part 7)
**Slide Title:** **Leading Care-Plan Adoption and Anti-Over-Nudging Guardrails Protect Long-Term Customer Trust**
- **North Star:** 90-Day Core Repeat Booking Rate (excl. InstaHelp, redos, warranties, refunds).
- **Leading Indicators:**
  - *Care Plan Adoption & Day-30 Check-In Rate* (% completing >=1 DIY self-check by Day 30).
  - *Cross-Category Need Mapping Rate* (% shortlisting an adjacent core category within 60 days).
- **AI Agent Eval:** *Right-Tool / Right-Moment Precision* (human-audited % of recommendations matching household setup, season, and elapsed days).
- **Guardrail:** *Anti-Over-Nudging / Unnecessary Service Rate* (% flagged "too soon / irrelevant" + % skipping DIY-first guidance).

---

## Slide 10 — Risks, Limitations & Mitigation Plan (Part 8)
**Slide Title:** **Preventing Checklist Fatigue and Perceived Upselling Is Critical to Sustaining 90-Day Engagement**
- **Risk 1: Checklist Fatigue (High):** Users ignore generic reminders -> *Mitigation:* Anchor to real seasonal/city triggers & 2-min DIY checks.
- **Risk 2: Perceived Pushy Upselling (High):** Users feel nudged toward unneeded services -> *Mitigation:* Mandatory "Self-Check First" rule telling users when they do NOT need a paid booking.
- **Risk 3: Cold-Start Context Gap (Medium):** Low input completion -> *Mitigation:* Only 3 required fields (Anchor Service, City/Season, Home Type).
- **Risk 4: Technical Misdiagnosis (Medium):** Advice mismatch -> *Mitigation:* Preventive guidance only; zero automated bookings or pro messaging.
