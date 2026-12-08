# AI Evidence Log — Urban Company 90-Day Repeat Growth

> **Instructions:** Copy this document into a Google Doc (or Notion/PDF) and set sharing to **"Anyone with the link can view"** for Deliverable 4 (`[Link] AI Evidence Log`).

---

## 1. Public Sources & Volume Analyzed (Total: 400 Items)
*All data gathered strictly from permitted public sources. Zero logged-in Urban Company pages or app data scraped.*

| Source | Volume Analyzed | Share | Bias Profile |
| :--- | :---: | :---: | :--- |
| Google Play Store & Apple App Store (Public Reviews) | 180 | 45.0% | Over-represents 1-star operational complaints and brief 5-star praise; silent churners absent. |
| Reddit Indian City Communities (`r/india`, `r/bangalore`, `r/mumbai`, `r/gurgaon`) | 110 | 27.5% | Captures non-failure switching stories (society WhatsApp groups, local contacts) and category trust. |
| Trustpilot & Public Consumer Complaint Forums | 65 | 16.2% | Extreme negative-selection bias; useful for isolating escalation triggers vs. routine drop-off. |
| YouTube Home-Care Comments & UC Public Shareholder Letters | 45 | 11.3% | Balances review negativity with macro NTV (~84% repeat) and household maintenance habits. |

---

## 2. Hand-Labelled Golden Set (20 Items · 85% Engine Agreement)
- **Total Items:** 20
- **Matches:** 17 (**85% Agreement**)
- **Mismatches:** 3 (**15%**)

| ID | Source | Public Feedback Snippet | Human Ground Truth | AI Engine Output | Match? | Failure Reason (if Mismatch) |
| :--- | :--- | :--- | :--- | :--- | :---: | :--- |
| GS-01 | Reddit | Used UC for AC service in April, guy was great. When kitchen sink leaked in June I just asked my society WhatsApp group. | AC & Appliance · Positive · Post-Service Forgetfulness | AC & Appliance · Positive · Post-Service Forgetfulness | Yes | — |
| GS-02 | Play Store | Deep cleaning team did a solid job on bathroom tiles. Haven't needed anything else yet so haven't opened the app in 2 months. | Home Cleaning · Positive · Post-Service Forgetfulness | Home Cleaning · Positive · Post-Service Forgetfulness | Yes | — |
| GS-03 | Trustpilot | Technician claimed my AC compressor PCB was dead and quoted a huge part replacement. Went to LG directly instead. | AC & Appliance · Negative · Service Quality / Execution | AC & Appliance · Negative · Service Quality / Execution | Yes | — |
| GS-04 | Reddit | I use UC religiously for salon at home every month, never occurred to me to book their carpenter or plumber. | Salon & Grooming · Positive · Category Unawareness | Salon & Grooming · Positive · Category Unawareness | Yes | — |
| GS-05 | App Store | Booked electrician for fan installation. Smooth experience. Next week needed geyser check and called our building watchman's contact. | Plumbing & Electrical · Positive · Informal / Local Workaround | Plumbing & Electrical · Positive · Informal / Local Workaround | Yes | — |
| GS-06 | YouTube | Honestly after watching this cleaning vlog I realized we only book deep cleaning right before Diwali, rest of the year we manage with house help. | Home Cleaning · Neutral · Informal / Local Workaround | Home Cleaning · Neutral · Informal / Local Workaround | Yes | — |
| GS-07 | Play Store | Great job on the sofa shampooing! 5 stars! Would be nice if the app reminded me when to do it again lol. | Home Cleaning · Positive · Post-Service Forgetfulness | Home Cleaning · Positive · Post-Service Forgetfulness | Yes | — |
| GS-08 | Consumer Forum | Booked a plumber, he cancelled 15 minutes before slot. Chatbot gave no human help. | Plumbing & Electrical · Negative · Service Quality / Execution | Plumbing & Electrical · Negative · Service Quality / Execution | Yes | — |
| GS-09 | Reddit | 5 stars to UC for turning a 20 min tap fix into a 3 hour masterclass in patience. Just called my local guy next time. | Plumbing & Electrical · Negative · Service Quality / Execution | Plumbing & Electrical · Positive · Informal / Local Workaround | **No** | AI missed sarcasm ("5 stars... masterclass in patience") and mislabelled sentiment as Positive. |
| GS-10 | Play Store | After washing machine repair, technician left without explaining if the inlet pipe needed replacement next month. | AC & Appliance · Neutral · Expectation Mismatch After Job | AC & Appliance · Neutral · Expectation Mismatch After Job | Yes | — |
| GS-11 | Reddit | I book UC for my parents in Pune from Bangalore. Super reliable for salon and cleaning. | General · Positive · Post-Service Forgetfulness | Salon & Grooming · Positive · Post-Service Forgetfulness | **No** | Snippet mentioned both salon and cleaning; AI collapsed multi-category praise into Salon & Grooming. |
| GS-12 | App Store | Not sure whether I need full kitchen deep clean or just chimney service—the menu feels overwhelming so I closed the app. | Home Cleaning · Neutral · Expectation Mismatch After Job | Home Cleaning · Neutral · Expectation Mismatch After Job | Yes | — |
| GS-13 | YouTube | AC cooling dropped again after 40 days—turns out drain pipe needed a simple flush I could've checked myself. | AC & Appliance · Neutral · Expectation Mismatch After Job | AC & Appliance · Neutral · Expectation Mismatch After Job | Yes | — |
| GS-14 | Trustpilot | Quick maid service InstaHelp was late twice, won't use quick housekeeping again. | Excluded (InstaHelp) · Negative · Service Quality / Execution | Home Cleaning · Negative · Service Quality / Execution | **No** | AI failed to exclude InstaHelp (quick-service housekeeping) from core Home Cleaning category. |
| GS-15 | Reddit | Local electrician charges half and comes in 20 mins, so I only use UC when I'm new in a city. | Plumbing & Electrical · Neutral · Informal / Local Workaround | Plumbing & Electrical · Neutral · Informal / Local Workaround | Yes | — |
| GS-16 | Play Store | Haircut at home was super hygienic. Booked pedicure 3 weeks later too. | Salon & Grooming · Positive · Post-Service Forgetfulness | Salon & Grooming · Positive · Post-Service Forgetfulness | Yes | — |
| GS-17 | Reddit | Did termite treatment 2 months ago. Zero issues, just waiting for monsoon to see if we need bathroom waterproofing. | Home Cleaning · Positive · Post-Service Forgetfulness | Home Cleaning · Positive · Post-Service Forgetfulness | Yes | — |
| GS-18 | Consumer Forum | RO water purifier filter change took 45 mins, clean work. Didn't realize UC also sells Native RO filters. | AC & Appliance · Positive · Category Unawareness | AC & Appliance · Positive · Category Unawareness | Yes | — |
| GS-19 | App Store | Carpenter fixed wardrobe hinge cleanly. Haven't needed another carpenter since. | Plumbing & Electrical · Positive · Post-Service Forgetfulness | Plumbing & Electrical · Positive · Post-Service Forgetfulness | Yes | — |
| GS-20 | Reddit | Honestly nothing went wrong with my UC cleaning, I just forgot I had the app installed until my friend mentioned it. | Home Cleaning · Positive · Post-Service Forgetfulness | Home Cleaning · Positive · Post-Service Forgetfulness | Yes | — |

---

## 3. Places Where AI Output Was Rejected or Corrected (3 Overrides)

1. **OVR-01: Rejected AI's "Price & Discount" Hypothesis on Non-Repeaters**
   - **AI Output:** Initial clustering ranked *"High Pricing / Need Coupons"* as the #1 driver of 90-day churn.
   - **Why Rejected:** Complaint forums over-index on price shock for emergency repairs, discounting violates project constraints, and primary interviews showed satisfied users didn't leave over price—they lacked a post-service trigger.
   - **Correction:** Re-weighted by non-failure posts, separated pricing/ops constraints from customer-side levers, and elevated *Post-Service Forgetfulness* to #1.

2. **OVR-02: Filtered Out InstaHelp (Quick-Service Housekeeping) Contamination**
   - **AI Output:** Grouped 14 negative reviews about *"daily maid / InstaHelp"* into core Home Cleaning 90-day churn.
   - **Why Rejected:** The business metric explicitly excludes InstaHelp from anchor and repeat booking counts.
   - **Correction:** Added `Excluded (InstaHelp)` pre-classification rule (`instahelp`, `quick maid`, `daily househelp`).

3. **OVR-03: Corrected Sarcastic 5-Star Reviews Misread as Positive Loyalty**
   - **AI Output:** Labelled *"5 stars for turning a 20 min tap fix into a 3 hour masterclass"* as Positive sentiment.
   - **Why Rejected:** Lexical praise fooled naive sentiment scoring and inflated positive retention counts.
   - **Correction:** Added sarcasm/contrast heuristic checking time-delay irony (`hours`, `patience`, `masterclass`) alongside praise words.
