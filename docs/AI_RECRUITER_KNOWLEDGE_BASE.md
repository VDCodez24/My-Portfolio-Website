# AI Recruiter Assistant — Knowledge Base & Grounding Rules

- **Working Name**: `Ask Vanshaj` *(configurable; alternative considered: `Vanshaj Intelligence`)* `[Needs user confirmation]`
- **Subtitle**: *"An AI-powered guide to Vanshaj's professional portfolio."*
- **Status**: **PLANNED / NOT IMPLEMENTED** — Do not present as operational until backend, provider, security, evidence mapping, and rule-based fallback are built and tested (Step 11).

## Core Grounding & Accuracy Rules
1. Clearly disclose that it is an AI guide; never impersonate Vanshaj live.
2. Answer strictly from the single structured portfolio knowledge base; if undocumented, state that the detail is not currently documented.
3. Distinguish team-wide work from Vanshaj's documented role, implemented features from planned/proposed features, verified awards from participation, and ML models (XGBoost, Mitra AI) from deterministic/rules-based logic (shortage engine, emergency matching).
4. Return structured references (`answer`, `evidenceIds`, `projectIds`, `sectionIds`, `suggestedQuestions`) validated against `EVIDENCE_REGISTRY.md` — never render arbitrary LLM-generated URLs.
5. **Security & Fallback**: Server-side API route (`GROQ_API_KEY` primary evaluation, `GEMINI_API_KEY` alternative), input validation, rate limiting, HTTP 429/timeout handling, and deterministic rule-based fallback.
