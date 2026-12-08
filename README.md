# Urban Company — 90-Day Repeat Growth Case Study & Customer-Side AI MVP

NextLeap Product Manager Fellowship Graduation Project (Nov 2026) built with **Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion**.

## Key Features
- **AI-Powered Discovery Engine (`/api/discover`)**: Live public feedback classifier with automatic fallback heuristic engine (zero-config) or optional `GEMINI_API_KEY` / `OPENAI_API_KEY`, Opportunity Comparison Matrix, and Bias & Silence Mitigation explainer.
- **90-Day Repeat Metric Tree**: Decomposes the 90-day core repeat booking metric into customer-side product outcomes and out-of-scope exclusions.
- **Primary Research & Problem Definition**: Synthesizes 6 user interviews (repeaters vs. non-repeaters, zero PII) and traces thinking evolution from Business Metric to Root Cause.
- **AI Evidence Log Inspector**: Public corpus breakdown, filterable 20-item hand-labelled Golden Set (85% agreement), JSON export, and 3 Human-in-the-Loop override logs.
- **Customer-Side AI-Native MVP (`/api/mvp-plan`)**: *90-Day Home Care & Need-Trigger Planner* generating DIY-first Day 1–90 checkpoints with zero discounts, zero scraping, and zero account actions.

## Running Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## Optional LLM Configuration (`.env.local`)
The app works out-of-the-box with zero API keys via its deterministic heuristic engines. To enable live LLM responses, create `.env.local`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
# or
OPENAI_API_KEY=your_openai_api_key_here
```

## Deploy to Vercel
1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Optionally add `GEMINI_API_KEY` or `OPENAI_API_KEY` in Environment Variables.
4. Deploy.
