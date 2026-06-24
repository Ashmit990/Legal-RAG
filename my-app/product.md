# Know Your Rights — Product Documentation

## 1. Overview

**Problem:** Workers, tenants, and consumers in Nepal often don't know their legal rights under acts like the Labor Act 2017, Tenancy Act, and Consumer Protection Act. Legal help is expensive and inaccessible, so people don't act even when the law is on their side.

**Solution:** An AI agent system that takes a user's situation in plain language (Nepali or English), classifies the issue, retrieves the exact relevant law sections via RAG, generates a step-by-step action plan, and produces a downloadable complaint letter.

**This is not a chatbot.** It is a multi-step pipeline: classify → retrieve → plan → generate document.

---

## 2. Target Users

- Workers facing unpaid wages, wrongful termination, unsafe conditions
- Tenants facing deposit disputes, illegal eviction, rent issues
- Consumers facing fraud, defective products, refund disputes

---

## 3. Tech Stack

### Frontend

```
Next.js (App Router)   → React framework, routing + server/client components
Tailwind CSS           → styling
Lucide React           → icons
Framer Motion          → animations for the agent reasoning screen
Web Speech API          → built into browser, no install (voice input - stretch)
```

```bash
npx create-next-app@latest frontend
cd frontend
npm install lucide-react framer-motion
npx shadcn@latest init   # optional, for prebuilt UI components
```

---

### Backend

```
FastAPI         → API framework, exposes endpoints to Next.js
Uvicorn         → ASGI server to run FastAPI
Pydantic        → request/response validation and schemas
python-dotenv   → load .env credentials
```

```bash
pip install fastapi uvicorn pydantic python-dotenv --break-system-packages
```

---

### LLM Layer

```
Groq API   → primary inference (fast, free tier, used for demo)
Ollama     → local llama3.2 (offline fallback, privacy-friendly)
groq SDK   → Python client for Groq
ollama SDK → Python client for Ollama
```

```bash
pip install groq ollama --break-system-packages
```

Both share the same prompt templates — the app picks whichever client is configured, so switching between cloud and local is a one-line change.

---

### RAG / Vector Layer

```
ChromaDB              → persistent vector store for law sections
all-MiniLM-L6-v2      → default embedding model (auto-downloaded by ChromaDB)
```

```bash
pip install chromadb --break-system-packages
```

---

### PDF Handling

```
pdfplumber  → extract text from law PDFs (ingestion)
reportlab   → generate the downloadable complaint letter PDF
```

```bash
pip install pdfplumber reportlab --break-system-packages
```

---

### Utilities

```
re (built-in)     → regex for JSON cleanup and validation
json (built-in)   → parsing structured LLM output
os (built-in)     → environment variables
```

---

### Full requirements.txt (backend)

```
fastapi
uvicorn
pydantic
python-dotenv
groq
ollama
chromadb
pdfplumber
reportlab
```

---

## 4. Folder Structure

```
know-your-rights/
├── frontend/                       # Next.js app
│   ├── app/
│   │   ├── page.tsx                # Landing page
│   │   ├── intake/
│   │   │   └── page.tsx            # Situation input screen
│   │   ├── results/
│   │   │   └── page.tsx            # Results dashboard
│   │   ├── letter/
│   │   │   └── page.tsx            # Complaint letter preview/download
│   │   └── layout.tsx
│   ├── components/
│   │   ├── IntakeForm.tsx
│   │   ├── AgentReasoning.tsx      # Live "thinking steps" view
│   │   ├── ResultsDashboard.tsx
│   │   ├── CitationCard.tsx        # Expandable law section cards
│   │   ├── ActionPlan.tsx          # Step checklist
│   │   ├── SeverityBadge.tsx
│   │   ├── OfficeLocator.tsx
│   │   ├── ComplaintLetter.tsx
│   │   ├── FeedbackWidget.tsx
│   │   └── LanguageToggle.tsx
│   ├── lib/
│   │   └── api.ts                  # fetch wrapper to FastAPI backend
│   ├── public/
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/                         # FastAPI app
│   ├── main.py                      # app entry point, route definitions
│   ├── agents/
│   │   ├── classifier.py            # issue classification (structured output)
│   │   ├── retriever.py             # RAG retrieval from ChromaDB
│   │   ├── action_plan.py           # action plan generator
│   │   └── letter_generator.py      # complaint letter content generator
│   ├── rag/
│   │   ├── ingest.py                # PDF -> text -> chunks -> ChromaDB
│   │   ├── chunking.py              # section-aware chunking strategy
│   │   └── chroma_client.py         # ChromaDB persistent client setup
│   ├── data/
│   │   ├── raw_pdfs/
│   │   │   ├── labor_act_2017.pdf
│   │   │   ├── tenancy_act.pdf
│   │   │   ├── consumer_protection_act.pdf
│   │   │   └── right_to_information_act.pdf
│   │   ├── offices.json             # district office directory for locator
│   │   └── chroma_db/               # persistent vector store (generated)
│   ├── models/
│   │   └── schemas.py               # Pydantic request/response models
│   ├── utils/
│   │   ├── llm_client.py            # Groq/Ollama wrapper with fallback + retry
│   │   ├── token_logger.py          # logs tokens, latency, model per call
│   │   └── pdf_writer.py            # generates complaint letter PDF
│   ├── requirements.txt
│   └── .env                         # API keys, never committed
│
├── docs/
│   ├── product.md                   # this file
│   └── design.md                    # frontend/UX design (separate)
│
├── .gitignore
└── README.md
```

---

## 5. Core Pipeline (Agent Flow)

```
1. User describes situation (text or voice, NP/EN)
        ↓
2. Issue Classifier (structured JSON output)
   → issue_type, secondary_issue, urgency, relevant_acts
        ↓
3. RAG Retriever
   → searches ChromaDB across all stored acts
   → filters by similarity threshold
   → returns relevant sections with citations
        ↓
4. Action Plan Generator
   → step-by-step guidance grounded in retrieved sections
   → includes deadlines/escalation paths where applicable
        ↓
5. Complaint Letter Generator
   → drafts formal letter using user details + cited sections
   → exported as PDF
```

Every step has a fallback: if classification fails, default to general category; if retrieval returns nothing, respond "I don't have information on this" instead of guessing; if generation fails, return a basic templated output.

---

## 6. Core Features (v1)

- Plain-language situation intake (NP/EN)
- Issue classification (structured output)
- RAG retrieval with citation enforcement (no claim without a cited section)
- Confidence scoring on retrieved answers
- Severity/urgency labeling (urgent / important / informational)
- Step-by-step action plan
- Escalation pathway (what to do if the first step doesn't work)
- Downloadable complaint letter (PDF)
- Visible agent reasoning ("Classifying... Searching Labor Act... Found 3 sections...")
- Feedback widget (thumbs up/down per response)
- Anonymous by default — no login, no stored data

---

## 7. Stretch Features (v2)

- Document upload — contract checker (flags illegal clauses)
- Multi-act simultaneous search across all 4 acts
- Nearest government office locator by district
- Optional account to save case progress
- Voice input via Web Speech API

---

## 8. Data Sources

All public documents from Nepal Law Commission (lawcommission.gov.np):

- Labor Act, 2074 (2017)
- Tenancy Act
- Consumer Protection Act
- Right to Information Act

---

## 9. API Endpoints (Backend)

```
POST /api/analyze
  Input:  { "situation": "...", "language": "en|ne" }
  Output: { issue_type, urgency, relevant_acts, citations, action_plan }

POST /api/generate-letter
  Input:  { case_data, user_details }
  Output: PDF file (complaint letter)

GET /api/health
  Output: { status: "ok" }
```

---

## 10. Roadmap

```
Week 1 → PDF parsing + section-aware chunking + ingest acts into ChromaDB
Week 2 → Issue classifier + RAG retriever with citation enforcement
Week 3 → Action plan generator + FastAPI endpoints
Week 4 → Next.js frontend (intake, reasoning view, results dashboard)
Week 5 → Complaint letter generator (PDF) + feedback widget
Week 6 → Testing, eval pass, GitHub polish, deployment
```

---

## 11. Out of Scope (v1)

- Authentication/login
- Database beyond ChromaDB
- Multi-agent frameworks (LangChain/CrewAI) — built with plain Python for transparency
- Real-time government office API integration (static dataset instead)
