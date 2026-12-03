# Projects Catalog

> **Rules**: Keep projects strictly separated. Never merge `Seva Sathi` with `Life Share / RaktSetu`. Distinguish implemented, deployed, planned, and proposed capabilities.

---

## 1. Blood Donation Coordination Platform (`blood-donation-coordination-platform`)
- **Working Reference Name**: `Seva Sathi` *(Ambiguity: `SevaSetu` also supplied as a title — keep display name configurable until confirmed)* `[Needs user confirmation]`
- **Status**: Reported `Deployed / In Production` (2026 intake — verify live deployment state before public claims) `[Pending evidence]`
- **GitHub**: `https://github.com/VDCodez24/Seva-Sathi` `[Confirmed from intake]`
- **Live Demo**: `https://seva-sathi-gray.vercel.app/` `[Confirmed from intake]`
- **Team Size**: `4` `[Confirmed from intake]`
- **Documented Role**: Creative Development, Researcher, Frontend Designer, UI/UX Enhancement, Structuring, Deployment. *(Preserve team boundary; verify exact source-code commits before claiming backend/ML implementation.)* `[Confirmed from intake]`

### Problem & Target Users
- **Four Interconnected Problems**: (1) Donor mobilisation & no-shows; (2) Emergency donor discovery delays; (3) Blood bank inventory shortages vs. near-expiry waste; (4) Disconnected systems across facilities.
- **Seven User Groups**: Voluntary donors, patients & families, hospitals, blood banks, NGOs & camp organisers, volunteers, administrators. *(Do not invent software RBAC role names without source verification.)*

### Three Operational Workflows (Documented Design)
- **A. Donor & Camp Management**: Consent registration, camp/micro-slot scheduling, AI turnout prediction, reminders, dynamic waitlist promotion, QR attendance verification.
- **B. Emergency Donor Mobilisation**: Hospital-verified emergency requests, ABO/Rh compatibility + eligibility + municipal-zone filtering, progressive notification waves (`5 -> 10 -> 20`), duplicate-claim prevention, QR emergency pass, arrival verification.
- **C. Blood Bank Inventory Management**: Component tracking, First-Expiry-First-Out (FEFO) prioritisation, expiry monitoring, inter-bank transfers, shortage/demand monitoring.
- **Medical Safety Boundary**: Administrative coordination platform only; clinical eligibility, testing, and transfusion decisions belong to qualified healthcare professionals.

### Documented Technical Architecture & AI/ML (Verify Implementation in Repo)
- **Frontend**: React web app / PWA (Donor, Requester, Hospital, Blood Bank, Admin views).
- **Backend / Persistence**: Python FastAPI, REST APIs, JWT, 7-role RBAC, SSE, PostgreSQL (`SELECT FOR UPDATE` row-level locking), PostGIS, SQLAlchemy, Redis.
- **AI / ML & Deterministic Logic**:
  - *XGBoost Turnout Prediction*: Calibrated attendance probability (`0.01–0.99`) from historical attendance & engagement signals. *(Do not invent accuracy or dataset size.)*
  - *Mitra AI*: Groq Cloud (Qwen model) -> local Ollama fallback -> rule-based templates for operational summaries.
  - *Deterministic Shortage Engine*: Calculates available stock, safety buffers, 7-day rolling consumption, burn rate, and days of coverage (not ML).
  - *Emergency Matching*: Rules-based ABO/Rh, interval, availability, and zonal matching (not ML).
- **Integrations / Infra**: Telegram Bot API, Groq Cloud, Ollama, extensible SMS/WhatsApp, Nginx, Cloudflare.

---

## 2. Life Share / RaktSetu (`life-share-raktsetu`)
- **Status**: Earlier separate hackathon project (must NOT be merged with `Seva Sathi`) `[Confirmed from intake]`
- **Team**: `Epoch Zero` `[Confirmed from intake]`
- **Event & Result**: Runner-up / 2nd Place at **HACKRONYX 2.0** (24-hour hackathon, SVPCET). `[Confirmed from intake — pending official proof & exact date]`
- **Scope**: Intelligent blood-donation mobilisation and turnout coordination.

---

## 3. InfraRoute AI (`infraroute-ai`)
- **Status**: Proposed / DeepTech & Central India Hackathon concept `[Needs user confirmation]`
- **Details**: Stack, implementation status, personal contribution, and evidence not yet supplied. Do not invent details from the name. `[Not supplied]`
