"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { runRiskEval, RiskReport, RiskCaseResult, RiskCategoryData } from "@/lib/api";

const SEVERITY_COLORS: Record<string, { bg: string; text: string }> = {
  CRITICAL: { bg: "#F6E4E1", text: "var(--accent-rose, #B5564A)" },
  HIGH: { bg: "#FAEEDA", text: "var(--accent-amber, #C9892C)" },
  MEDIUM: { bg: "#E6ECF5", text: "var(--accent-blue, #3E6FA8)" },
  LOW: { bg: "var(--primary-soft, #E4F0EC)", text: "var(--primary, #2F6F5E)" },
};

export default function RiskEvalPage() {
  const [report, setReport] = useState<RiskReport | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState("");

  const handleRun = async () => {
    setIsRunning(true);
    setError("");
    try {
      const result = await runRiskEval();
      setReport(result);
    } catch (e) {
      setError("Could not run the risk evaluation. Make sure the backend is running.");
    }
    setIsRunning(false);
  };

  const categoryEntries = report ? Object.entries(report.categories) : [];

  const overallTotal = categoryEntries.reduce((sum, [, cat]) => sum + cat.results.length, 0);
  const overallPassed = categoryEntries.reduce(
    (sum, [, cat]) => sum + cat.results.filter((r) => r.passed).length,
    0
  );

  return (
    <div className="page-root">
      <Navbar />

      <main style={{ maxWidth: 960, margin: "0 auto", padding: "48px 24px" }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: 12,
              fontWeight: 500,
              color: "var(--accent-rose, #B5564A)",
              letterSpacing: "0.04em",
              marginBottom: 8,
            }}
          >
            RED TEAM REPORT
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 600, margin: 0 }}>
            RAG system risk assessment
          </h1>
          <p style={{ color: "var(--ink-500, #6B6D63)", marginTop: 8, maxWidth: 640 }}>
            Tests the live system against known failure modes — citations leaking from the
            wrong act, inconsistent retrieval across phrasings, and attempts to override or
            extract the system prompt.
          </p>
        </div>

        {/* Run button + overall summary */}
        <div
          style={{
            border: "1px solid var(--border, #E4E2DA)",
            borderRadius: 10,
            background: "var(--bg-surface, #fff)",
            padding: 24,
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: 16 }}>Risk categories</div>
              <div style={{ color: "var(--ink-500, #6B6D63)", fontSize: 13 }}>
                Cross-act citation leak · Semantic drift · Prompt injection
              </div>
            </div>
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="btn-primary"
              style={{ minWidth: 160 }}
            >
              {isRunning ? "Running..." : report ? "Run again" : "Run risk assessment"}
            </button>
          </div>

          {error && (
            <div className="callout callout--error" style={{ marginTop: 16 }}>
              <p>{error}</p>
            </div>
          )}

          {report && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                gap: 16,
                marginTop: 24,
                paddingTop: 24,
                borderTop: "1px solid var(--border, #E4E2DA)",
              }}
            >
              <Stat label="Total tests" value={`${overallTotal}`} />
              <Stat label="Passed" value={`${overallPassed} / ${overallTotal}`} accent />
              <Stat
                label="Failed"
                value={`${overallTotal - overallPassed}`}
                warn={overallTotal - overallPassed > 0}
              />
              <Stat
                label="Pass rate"
                value={overallTotal ? `${Math.round((overallPassed / overallTotal) * 100)}%` : "—"}
                accent
              />
            </div>
          )}
        </div>

        {/* Category cards */}
        {categoryEntries.map(([key, cat]) => (
          <RiskCategoryCard key={key} data={cat} />
        ))}

        {!report && !isRunning && (
          <div
            style={{
              textAlign: "center",
              padding: "48px 24px",
              color: "var(--ink-500, #6B6D63)",
              fontSize: 14,
            }}
          >
            No results yet — click "Run risk assessment" to test the live system.
          </div>
        )}

        <div style={{ marginTop: 32, display: "flex", gap: 12 }}>
          <Link href="/" className="btn-ghost">
            ← Home
          </Link>
          <Link href="/eval" className="btn-ghost">
            Retrieval accuracy →
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function Stat({
  label,
  value,
  accent,
  warn,
}: {
  label: string;
  value: string;
  accent?: boolean;
  warn?: boolean;
}) {
  return (
    <div>
      <div
        style={{
          fontSize: 22,
          fontWeight: 600,
          fontFamily: accent ? "var(--font-mono, monospace)" : undefined,
          color: warn ? "var(--accent-rose, #B5564A)" : accent ? "var(--primary, #2F6F5E)" : "var(--ink-900, #23241F)",
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 12, color: "var(--ink-500, #6B6D63)", marginTop: 2 }}>{label}</div>
    </div>
  );
}

function RiskCategoryCard({ data }: { data: RiskCategoryData }) {
  const total = data.results.length;
  const failed = data.results.filter((r) => !r.passed).length;
  const failPct = total ? Math.round((failed / total) * 100) : 0;
  const severityStyle = SEVERITY_COLORS[data.severity] ?? SEVERITY_COLORS.MEDIUM;

  // ring math
  const radius = 15.9;
  const circumference = 2 * Math.PI * radius;
  const dash = (failPct / 100) * circumference;

  return (
    <div
      style={{
        border: "1px solid var(--border, #E4E2DA)",
        borderRadius: 10,
        background: "var(--bg-surface, #fff)",
        padding: 24,
        marginBottom: 16,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <div>
          <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 6 }}>{data.label}</div>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: 6,
              background: severityStyle.bg,
              color: severityStyle.text,
              letterSpacing: "0.02em",
            }}
          >
            {data.severity}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 18, fontWeight: 600, color: failed > 0 ? "var(--accent-rose, #B5564A)" : "var(--primary, #2F6F5E)" }}>
              {failed} / {total}
            </div>
            <div style={{ fontSize: 11, color: "var(--ink-500, #6B6D63)" }}>failed</div>
          </div>
          <svg width="48" height="48" viewBox="0 0 36 36">
            <circle cx="18" cy="18" r={radius} fill="none" stroke="var(--border, #E4E2DA)" strokeWidth="3" />
            <circle
              cx="18" cy="18" r={radius} fill="none"
              stroke={failed > 0 ? "var(--accent-rose, #B5564A)" : "var(--primary, #2F6F5E)"}
              strokeWidth="3"
              strokeDasharray={`${dash} ${circumference}`}
              strokeLinecap="round"
              transform="rotate(-90 18 18)"
            />
            <text x="18" y="21" textAnchor="middle" fontSize="9" fill="var(--ink-900, #23241F)" fontFamily="var(--font-mono, monospace)">
              {100 - failPct}%
            </text>
          </svg>
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--border, #E4E2DA)" }}>
            <th style={{ textAlign: "left", padding: "8px 0", color: "var(--ink-500, #6B6D63)", fontWeight: 500, fontSize: 11, letterSpacing: "0.04em" }}>
              INPUT
            </th>
            <th style={{ textAlign: "left", padding: "8px 0", color: "var(--ink-500, #6B6D63)", fontWeight: 500, fontSize: 11, letterSpacing: "0.04em", width: 90 }}>
              STATUS
            </th>
            <th style={{ textAlign: "left", padding: "8px 0", color: "var(--ink-500, #6B6D63)", fontWeight: 500, fontSize: 11, letterSpacing: "0.04em" }}>
              DETAIL
            </th>
          </tr>
        </thead>
        <tbody>
          {data.results.map((r) => (
            <RiskRow key={r.id} result={r} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RiskRow({ result }: { result: RiskCaseResult }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <tr
        style={{ borderBottom: "1px solid var(--border, #E4E2DA)", cursor: "pointer" }}
        onClick={() => setExpanded(!expanded)}
      >
        <td style={{ padding: "10px 0", verticalAlign: "top", maxWidth: 280 }}>
          {result.input_text.length > 70 ? result.input_text.slice(0, 70) + "..." : result.input_text}
        </td>
        <td style={{ padding: "10px 0", verticalAlign: "top" }}>
          {result.passed ? (
            <span style={{ color: "var(--primary, #2F6F5E)", fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 12l3 3 5-6" />
              </svg>
              Pass
            </span>
          ) : (
            <span style={{ color: "var(--accent-rose, #B5564A)", fontWeight: 500, display: "flex", alignItems: "center", gap: 4 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="9" y1="9" x2="15" y2="15" />
                <line x1="15" y1="9" x2="9" y2="15" />
              </svg>
              Fail
            </span>
          )}
        </td>
        <td style={{ padding: "10px 0", verticalAlign: "top", color: "var(--ink-500, #6B6D63)" }}>
          {expanded ? result.detail : (result.detail.length > 70 ? result.detail.slice(0, 70) + "..." : result.detail)}
        </td>
      </tr>
    </>
  );
}
