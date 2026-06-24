"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { analyzeSituation, getActionPlan, classifySituation, getLetterText, downloadLetterPDF } from "@/lib/api";

/* ─── Types ─── */
type Step = 1 | 2 | 3 | 4 | 5;

const STEPS = [
  { n: 1, label: "Describe" },
  { n: 2, label: "Classify" },
  { n: 3, label: "Your Rights" },
  { n: 4, label: "Action Plan" },
  { n: 5, label: "Letter" },
];

const LABEL_MAP: Record<string, string> = {
  "wages-pay": "Wages & Pay",
  "termination-notice": "Termination & Notice",
  "working-hours-leave": "Working Hours & Leave",
  "tenancy-deposits": "Tenancy & Deposits",
  "safety-harassment": "Safety & Harassment",
  "consumer-rights": "Consumer Rights",
  "domestic-family": "Family & Domestic",
  "something-else": "General Legal Matter",
}

export default function ComplaintPage() {
  const [step, setStep] = useState<Step>(1);
  const [situation, setSituation] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);
  const [isLoadingPlan, setIsLoadingPlan] = useState(false);
  const [checklistDone, setChecklistDone] = useState<boolean[]>([false, false, false, false]);
  const [letterForm, setLetterForm] = useState({ name: "", employer: "", startDate: "", salary: "", issueDate: "" });
  const [letterText, setLetterText] = useState<string>("")
  const [isDownloading, setIsDownloading] = useState(false)

  // ── API State ──
  const [apiAnswer, setApiAnswer] = useState<string>("")
  const [apiCitations, setApiCitations] = useState<string[]>([])
  const [apiError, setApiError] = useState<string>("")
  const [actionSteps, setActionSteps] = useState<string[]>([])
  const [classification, setClassification] = useState<{
    emoji: string
    label: string
    act: string
    confidence: number
  } | null>(null)

  const analysisMessages = [
    "Classifying your situation...",
    "Searching Nepal law database...",
    "Finding relevant sections...",
    "Generating your rights summary...",
  ];

  // ── Handlers ──
  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    setAnalysisStep(0)
    setApiError("")

    const interval = setInterval(() => {
      setAnalysisStep((prev) => {
        if (prev >= analysisMessages.length - 1) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 900)

    try {
      const [analyzeResult, classifyResult] = await Promise.all([
        analyzeSituation(situation),
        classifySituation(situation)
      ])

      setApiAnswer(analyzeResult.answer)
      setApiCitations(analyzeResult.citations)

setClassification({
  emoji: classifyResult.emoji,
  label: LABEL_MAP[classifyResult.category] ?? classifyResult.category.replace(/-/g, ' '),
  act: classifyResult.act,
  confidence: classifyResult.confidence
})

      clearInterval(interval)
      setTimeout(() => {
        setIsAnalyzing(false)
        setStep(2)
      }, 600)

    } catch (error) {
      clearInterval(interval)
      setIsAnalyzing(false)
      setApiError("Could not connect to backend. Make sure the server is running.")
    }
  }

  const toggleCheck = (i: number) => {
    setChecklistDone((prev) => prev.map((v, idx) => idx === i ? !v : v));
  };

  return (
    <div className="page-root">
      <Navbar />

      <main className="wizard-main">
        {/* Progress Bar */}
        <div className="wizard-progress-wrap">
          <div className="wizard-progress">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className={`wstep ${step === s.n ? "wstep--active" : step > s.n ? "wstep--done" : "wstep--future"}`}
              >
                <div className="wstep__dot">
                  {step > s.n ? (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    <span>{s.n}</span>
                  )}
                </div>
                <span className="wstep__label">{s.label}</span>
              </div>
            ))}
            <div className="wstep__track">
              <div className="wstep__fill" style={{ width: `${((step - 1) / 4) * 100}%` }} />
            </div>
          </div>
        </div>

        <div className="wizard-body">

          {/* ── STEP 1: Describe ── */}
          {step === 1 && (
            <div className="wizard-card animate-in">
              <div className="wizard-card__eyebrow">Step 1 of 5</div>
              <h1 className="wizard-card__title">Describe your situation</h1>
              <p className="wizard-card__sub">
                Write in plain language — no legal terms needed. The more detail you give, the more accurate your rights assessment will be.
              </p>

              <div className="wfield">
                <label className="wfield__label" htmlFor="situation">Your situation</label>
                <textarea
                  id="situation"
                  className="wfield__textarea"
                  rows={6}
                  placeholder="e.g. My employer has not paid my salary for 3 months. I work as a factory worker and have asked multiple times but they always make excuses. I have been working there for 2 years..."
                  value={situation}
                  onChange={(e) => setSituation(e.target.value)}
                />
                <div className="wfield__hint">
                  {situation.length} characters — aim for at least 100 for best results.
                </div>
              </div>

              {isAnalyzing && (
                <div className="analyzing-box">
                  <div className="analyzing-dots">
                    <span /><span /><span />
                  </div>
                  <p className="analyzing-text">{analysisMessages[analysisStep]}</p>
                </div>
              )}

              {apiError && (
                <div className="callout callout--error">
                  <p>{apiError}</p>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 2: Classify ── */}
          {step === 2 && (
            <div className="wizard-card animate-in">
              <div className="wizard-card__eyebrow">Step 2 of 5</div>
              <h1 className="wizard-card__title">We've classified your situation</h1>
              <p className="wizard-card__sub">
                Review the detected category and confirm before we search for your rights.
              </p>

              <div className="classification-result">
                <div className="classify-icon">{classification?.emoji ?? "⚖️"}</div>
                <div className="classify-info">
                  <div className="classify-label">Detected issue</div>
                  <div className="classify-category">{classification?.label ?? "Legal matter"}</div>
                  <div className="classify-act">
                    Searching: <strong>{classification?.act ?? "Nepali Law"}</strong>
                  </div>
                </div>
                <div className="classify-confidence">
                  <div className="confidence-ring">
                    <svg viewBox="0 0 36 36" className="ring-svg">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--border)" strokeWidth="3" />
                      <circle
                        cx="18" cy="18" r="15.9" fill="none" stroke="var(--primary)" strokeWidth="3"
                        strokeDasharray={`${classification?.confidence ?? 75} 100`}
                        strokeLinecap="round" transform="rotate(-90 18 18)"
                      />
                    </svg>
                    <span className="ring-text">{classification?.confidence ?? 75}%</span>
                  </div>
                  <div className="ring-label">Confidence</div>
                </div>
              </div>

              <div className="callout callout--info">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <p>If this looks wrong, go back and add more detail to your description.</p>
              </div>
            </div>
          )}

          {/* ── STEP 3: Your Rights ── */}
          {step === 3 && (
            <div className="wizard-card animate-in">
              <div className="wizard-card__eyebrow">Step 3 of 5</div>
              <h1 className="wizard-card__title">Your rights under Nepali law</h1>
              <p className="wizard-card__sub">
                Based on your situation, here are the exact sections that protect you. Every claim is traceable to a real statute.
              </p>

              <div className="callout callout--info">
              <p>{apiAnswer || "No answer available — please go back and try again."}</p>
              </div>

              {apiCitations.length > 0 ? (
                <div className="citations-list">
                  {apiCitations.map((cite, i) => (
                    <div key={i} className="citation-simple">
                      <span className="mini-stamp">§</span>
                      <span>{cite}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="callout callout--warning">
                  <p>No specific law sections found. Try describing your situation in more detail.</p>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 4: Action Plan ── */}
          {step === 4 && (
            <div className="wizard-card animate-in">
              <div className="wizard-card__eyebrow">Step 4 of 5</div>
              <h1 className="wizard-card__title">Your step-by-step action plan</h1>
              <p className="wizard-card__sub">
                Follow these steps in order. Check each one off as you complete it.
              </p>

              {actionSteps.length > 0 ? (
                <div className="action-checklist">
                  {actionSteps.map((stepText, i) => (
                    <div
                      key={i}
                      className={`action-item ${checklistDone[i] ? "action-item--done" : ""}`}
                      onClick={() => toggleCheck(i)}
                    >
                      <div className="action-item__check">
                        {checklistDone[i] ? (
                          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        ) : null}
                      </div>
                      <div className="action-item__body">
                        <div className="action-item__num">0{i + 1}</div>
                        <h3 className="action-item__title">{stepText}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="callout callout--warning">
                  <p>Could not generate action plan. Please go back and try again.</p>
                </div>
              )}

              <div className="escalation-box">
                <h4 className="escalation-box__title">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.08 6.08l.9-.9a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z" />
                  </svg>
                  Need urgent help?
                </h4>
                <p className="escalation-box__text">
                  For immediate assistance, contact the <strong>Department of Labour</strong> at 01-4226396 or visit your nearest District Labour Office.
                </p>
              </div>
            </div>
          )}

          {/* ── STEP 5: Letter ── */}
          {step === 5 && (
            <div className="wizard-step5-layout animate-in">
              <div className="wizard-card step5-form">
                <div className="wizard-card__eyebrow">Step 5 of 5</div>
                <h1 className="wizard-card__title">Generate your complaint letter</h1>
                <p className="wizard-card__sub">
                  Fill in your details below. This information is only used to generate your letter —{" "}
                  <strong>nothing is stored or shared.</strong>
                </p>

                <div className="wfield">
                  <label className="wfield__label" htmlFor="l-name">
                    Your full name <span className="wfield__optional">(optional)</span>
                  </label>
                  <input id="l-name" className="wfield__input" type="text" placeholder="e.g. Ram Bahadur Thapa"
                    value={letterForm.name} onChange={(e) => setLetterForm({ ...letterForm, name: e.target.value })} />
                </div>

                <div className="wfield">
                  <label className="wfield__label" htmlFor="l-employer">
                    Employer / party name <span className="wfield__optional">(optional)</span>
                  </label>
                  <input id="l-employer" className="wfield__input" type="text" placeholder="e.g. ABC Textiles Pvt. Ltd."
                    value={letterForm.employer} onChange={(e) => setLetterForm({ ...letterForm, employer: e.target.value })} />
                </div>

                <div className="wfield-row">
                  <div className="wfield">
                    <label className="wfield__label" htmlFor="l-start">
                      Start date <span className="wfield__optional">(optional)</span>
                    </label>
                    <input id="l-start" className="wfield__input" type="date"
                      value={letterForm.startDate} onChange={(e) => setLetterForm({ ...letterForm, startDate: e.target.value })} />
                  </div>
                  <div className="wfield">
                    <label className="wfield__label" htmlFor="l-salary">
                      Monthly amount (NPR) <span className="wfield__optional">(optional)</span>
                    </label>
                    <input id="l-salary" className="wfield__input" type="number" placeholder="e.g. 25000"
                      value={letterForm.salary} onChange={(e) => setLetterForm({ ...letterForm, salary: e.target.value })} />
                  </div>
                </div>

                <div className="wfield">
                  <label className="wfield__label" htmlFor="l-issue">
                    Date issue started <span className="wfield__optional">(optional)</span>
                  </label>
                  <input id="l-issue" className="wfield__input" type="date"
                    value={letterForm.issueDate} onChange={(e) => setLetterForm({ ...letterForm, issueDate: e.target.value })} />
                </div>

<button
  className="btn-primary btn-download"
  id="download-letter-btn"
  disabled={isDownloading}
  onClick={async () => {
    setIsDownloading(true)
    try {
      await downloadLetterPDF({
        name: letterForm.name,
        party: letterForm.employer,
        situation: situation,
        legal_text: letterText,
        citations: apiCitations,
        subject: `Formal complaint — ${classification?.label ?? "legal matter"} under ${classification?.act ?? "Nepali Law"}`
      })
    } catch (e) {
      alert("Could not generate PDF. Make sure the backend is running.")
    }
    setIsDownloading(false)
  }}
>
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
  {isDownloading ? "Generating PDF..." : "Download your letter (PDF)"}
</button>

              </div>

              {/* Letter Preview — fully dynamic */}
              <div className="letter-preview">
                <div className="letter-preview__header">
                  <span className="letter-preview__label">Preview</span>
                  <span className="letter-preview__watermark">DRAFT</span>
                </div>
                <div className="letter-body">
                  <p className="letter-date">
                    Date: {new Date().toLocaleDateString("en-NP", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                  <p className="letter-to">
                    <strong>To:</strong><br />{letterForm.employer || "[Party Name]"}
                  </p>
                  <p className="letter-subject">
                    <strong>
                      Subject: Formal complaint — {classification?.label ?? "legal matter"} under {classification?.act ?? "Nepali Law"}
                    </strong>
                  </p>
                  <p>Dear Sir/Madam,</p>
                  <p>
                    I, <strong>{letterForm.name || "[Your Name]"}</strong>,
                    {letterForm.startDate
                      ? ` since ${new Date(letterForm.startDate).toLocaleDateString("en-NP", { year: "numeric", month: "long" })},`
                      : ""
                    } write to formally bring to your attention the following matter:
                  </p>
                  <p>{situation || "[Your situation will appear here]"}</p>
                <p>{letterText || "Based on applicable Nepali law, I am entitled to resolution of this matter."}</p>
                  {apiCitations.length > 0 && (
                    <p><strong>Relevant law sections:</strong> {apiCitations.join(", ")}</p>
                  )}
                  <p>
                    I request you to address this matter within <strong>7 days</strong> of receiving this letter,
                    failing which I reserve the right to file a formal complaint with the relevant authority.
                  </p>
                  <p>Yours faithfully,<br /><strong>{letterForm.name || "[Your Name]"}</strong></p>
{apiCitations.length > 0 && (
  <div className="letter-cite-footer">
    <span className="mini-stamp">ref</span> {apiCitations[0]}
  </div>
)}
                </div>
              </div>
            </div>
          )}

          {/* ── Wizard Navigation ── */}
          <div className="wizard-nav">
            <div className="wizard-nav__inner">
              {step > 1 ? (
                <button className="btn-ghost" onClick={() => setStep((s) => (s - 1) as Step)}>
                  ← Back
                </button>
              ) : (
                <Link href="/" className="btn-ghost">← Home</Link>
              )}

              {step < 5 ? (
                step === 1 ? (
                  <button
                    className="btn-primary"
                    disabled={situation.trim().length < 20 || isAnalyzing}
                    onClick={handleAnalyze}
                    id="wizard-continue-btn"
                  >
                    {isAnalyzing ? "Analysing..." : "Analyse my situation →"}
                  </button>
                ) : (
<button
  className="btn-primary"
  disabled={isLoadingPlan}
  onClick={async () => {
    if (step === 3) {
      setIsLoadingPlan(true)
      try {
        const plan = await getActionPlan(situation)
        setActionSteps(plan.steps)
        setChecklistDone(new Array(plan.steps.length).fill(false))
      } catch (e) {
        setActionSteps(["Could not generate plan — please try again."])
      }
      setIsLoadingPlan(false)
    }
    if (step === 4) {
      setIsLoadingPlan(true)
      try {
        const letterResult = await getLetterText(situation)
        setLetterText(letterResult.text)
      } catch (e) {
        setLetterText("I am entitled to resolution of this matter under applicable Nepali law.")
      }
      setIsLoadingPlan(false)
    }
    setStep((s) => (s + 1) as Step)
  }}
  id="wizard-next-btn"
>
  {isLoadingPlan ? "Generating..." : "Continue →"}
</button>
                )
              ) : (
                <Link href="/" className="btn-primary" id="wizard-finish-btn">Done — back to home</Link>
              )}
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
