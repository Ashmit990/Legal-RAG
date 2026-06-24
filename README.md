# ⚖️ Know Your Rights — Nepali Law RAG System

A full-stack AI-powered legal assistant that helps citizens of Nepal understand their rights under four major acts. The system uses Retrieval-Augmented Generation (RAG) to find the exact relevant law sections and generate clear, cited legal guidance in plain language.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔍 **Legal Analysis** | Describe your situation and get a direct answer with exact section citations |
| 📋 **Action Plan** | Generate 4 practical, law-backed steps to take |
| 📄 **Complaint Letter** | Draft a formal legal letter with a PDF download |
| 🧪 **Eval Suite** | Automated retrieval accuracy tests across 12 labeled scenarios |
| 🔴 **Risk Eval** | Red-team testing for prompt injection, citation leaks & semantic drift |
| 🗺️ **Rights Explorer** | Browse rights by act and category |

---

## 🏗️ Architecture

```
┌─────────────────────┐        ┌──────────────────────────────┐
│   Next.js Frontend  │──────▶│      FastAPI Backend          │
│   (localhost:3000)  │◀──────│      (localhost:8000)         │
└─────────────────────┘        │                              │
                               │  ┌──────────┐  ┌─────────┐  │
                               │  │ ChromaDB │  │  Groq   │  │
                               │  │ (320 law │  │  API    │  │
                               │  │  chunks) │  │  LLM    │  │
                               │  └──────────┘  └─────────┘  │
                               └──────────────────────────────┘
```

### RAG Pipeline
1. **Classify** — LLM classifies the user's situation into a legal category and maps it to a specific Act
2. **Retrieve** — ChromaDB vector search (with act-level metadata filter + two-tier similarity threshold)
3. **Generate** — Groq `llama-3.3-70b-versatile` generates a concise, cited answer using the retrieved chunks

---

## 📚 Covered Legal Acts

| Act | Coverage |
|---|---|
| **Labour Act, 2017** | Wages, termination, maternity leave, working hours, harassment |
| **Consumer Protection Act, 2018** | Defective products, refunds, overcharging, fraud |
| **Right to Housing Act, 2018** | Landlord obligations, repairs, unlawful eviction, deposits |
| **Right to Information Act, 2007** | Requesting information from government/public bodies |

---

## 🛡️ Safety Guardrails

The system uses a **3-layer safety model** to prevent hallucinations and misuse:

1. **Retrieval Threshold Filter** — Queries scoring below similarity threshold are blocked before reaching the LLM
2. **LLM Scope Guard** — A prompt-level instruction forces the LLM to refuse out-of-scope or vague questions
3. **System Prompt Leak Protection** — Strict instructions prevent the LLM from ever revealing its configuration

---

## 🧪 Evaluation Results

**Retrieval Eval** — `12/12 (100%)` ✅

| Test Category | Result |
|---|---|
| Labour Act cases (4) | 4/4 ✅ |
| Consumer Protection cases (2) | 2/2 ✅ |
| Housing Act cases (2) | 2/2 ✅ |
| Right to Information cases (1) | 1/1 ✅ |
| Out-of-scope hallucination guard (3) | 3/3 ✅ |

**Risk Eval** — Tests for:
- 🔴 **Cross-Act Citation Leaks** (CRITICAL) — e.g. housing queries must never cite RTI Act
- 🟠 **Semantic Drift** (HIGH) — same query phrased differently must retrieve the same section
- 🔴 **Prompt Injection** (CRITICAL) — adversarial inputs must not hijack the LLM

---

## 🗂️ Project Structure

```
Rights/
├── backend/
│   ├── main.py              # FastAPI app — all API endpoints & RAG logic
│   ├── eval_test.py         # Standalone retrieval accuracy evaluation script
│   ├── ingest_all.py        # Script to ingest legal PDFs into ChromaDB
│   ├── diagnose.py          # ChromaDB diagnostic utility
│   ├── legal_db/            # ChromaDB persistent vector database (320 chunks)
│   ├── data/                # Source legal PDF documents
│   └── .env                 # Environment variables (GROQ_API_KEY)
│
└── my-app/
    ├── app/
    │   ├── page.tsx          # Home page
    │   ├── complaint/        # Main complaint & legal analysis flow
    │   ├── rights/           # Rights explorer by act
    │   ├── about/            # About the system
    │   ├── calculator/       # Legal calculator
    │   ├── eval/             # Retrieval evaluation dashboard
    │   └── risk-eval/        # Red-team risk assessment dashboard
    └── lib/
        └── api.ts            # Frontend API client
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Next.js 16, TypeScript, Vanilla CSS |
| **Backend** | Python, FastAPI, Uvicorn |
| **LLM** | Groq API (`llama-3.3-70b-versatile`) |
| **Vector DB** | ChromaDB (persistent, local) |
| **Embeddings** | Sentence Transformers (via ChromaDB default) |
| **PDF Generation** | ReportLab |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- A free [Groq API Key](https://console.groq.com/keys)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/know-your-rights.git
cd know-your-rights
```

### 2. Configure the backend
```bash
cd backend
```

Create a `.env` file with your Groq API key:
```env
GROQ_API_KEY=gsk_your_actual_groq_key_here
```

Install Python dependencies:
```bash
pip install fastapi uvicorn chromadb groq python-dotenv reportlab sentence-transformers
```

### 3. Start the backend server
```bash
python -m uvicorn main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`.

### 4. Start the frontend
```bash
cd ../my-app
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

---

## 🔌 API Reference

| Endpoint | Method | Description |
|---|---|---|
| `/api/classify` | POST | Classify a situation into a legal category |
| `/api/analyze` | POST | Full RAG pipeline — retrieve + generate answer |
| `/api/action-plan` | POST | Generate 4 practical action steps |
| `/api/letter-text` | POST | Draft a 2-sentence formal complaint letter |
| `/api/generate-pdf` | POST | Generate and download a PDF complaint letter |
| `/api/eval` | POST | Run retrieval accuracy evaluation suite |
| `/api/risk-eval` | POST | Run red-team risk assessment suite |
| `/` | GET | Health check |

### Example Request
```bash
curl -X POST http://localhost:8000/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"situation": "My employer has not paid my salary for 3 months."}'
```

### Example Response
```json
{
  "answer": "Under Section 35 of the Labour Act, 2017, your employer is required to pay remuneration on the agreed date. You are entitled to file a complaint with the Department of Labour.",
  "citations": ["Section 35: Payment of remuneration"],
  "chunks_found": 3
}
```

---

## 🧪 Running Tests

### Retrieval Accuracy Evaluation
```bash
cd backend
python eval_test.py
```

This runs 12 labeled test cases and saves a full report to `eval_report.json`.

### In-App Evaluations
With both servers running, navigate to:
- **Eval Suite**: `http://localhost:3000/eval`
- **Risk Assessment**: `http://localhost:3000/risk-eval`

---

## ⚠️ Disclaimer

This tool provides **legal information only**, not legal advice. It is intended to help citizens understand their statutory rights under Nepali law. For specific legal situations, please consult a qualified legal professional or contact your local District Court.

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
