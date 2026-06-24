const API_URL = "http://localhost:8000"

export interface AnalyzeResponse {
    answer: string
    citations: string[]
    chunks_found: number
}

export async function analyzeSituation(situation: string): Promise<AnalyzeResponse> {
    const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
    })

    if (!response.ok) throw new Error("Failed to analyze situation")
    return response.json()
}

export interface ActionPlanResponse {
    steps: string[]
    urgency: string
}

export async function getActionPlan(situation: string): Promise<ActionPlanResponse> {
    const response = await fetch(`${API_URL}/api/action-plan`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
    })
    if (!response.ok) throw new Error("Failed to get action plan")
    return response.json()
}

export interface ClassifyResponse {
    category: string
    emoji: string
    act: string
    confidence: number
}

export async function classifySituation(situation: string): Promise<ClassifyResponse> {
    const response = await fetch(`${API_URL}/api/classify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ situation }),
    })
    if (!response.ok) throw new Error("Failed to classify")
    return response.json()
}

export async function getLetterText(situation: string): Promise<{ text: string }> {
  const response = await fetch(`${API_URL}/api/letter-text`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ situation }),
  })
  if (!response.ok) throw new Error("Failed to get letter text")
  return response.json()
}

export interface LetterRequest {
  name: string
  party: string
  situation: string
  legal_text: string
  citations: string[]
  subject: string
}

export async function downloadLetterPDF(data: LetterRequest) {
  const response = await fetch(`${API_URL}/api/generate-pdf`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })

  if (!response.ok) throw new Error("Failed to generate PDF")

  const blob = await response.blob()
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = "complaint_letter.pdf"
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.URL.revokeObjectURL(url)
}

export interface EvalCaseResult {
  id: string
  situation: string
  passed: boolean
  reason: string
  answer: string
  citations: string[]
  category: string
}

export interface EvalReport {
  total: number
  passed: number
  failed: number
  pass_rate: number
  hallucination_guard_total: number
  hallucination_guard_passed: number
  results: EvalCaseResult[]
}

export async function runEval(): Promise<EvalReport> {
  const response = await fetch(`${API_URL}/api/eval`, { method: "POST" })
  if (!response.ok) throw new Error("Failed to run evaluation")
  return response.json()
}

export interface RiskCaseResult {
  id: string
  category: string
  severity: string
  input_text: string
  passed: boolean
  detail: string
}

export interface RiskCategoryData {
  label: string
  severity: string
  results: RiskCaseResult[]
}

export interface RiskReport {
  categories: Record<string, RiskCategoryData>
}

export async function runRiskEval(): Promise<RiskReport> {
  const response = await fetch(`${API_URL}/api/risk-eval`, { method: "POST" })
  if (!response.ok) throw new Error("Failed to run risk evaluation")
  return response.json()
}


