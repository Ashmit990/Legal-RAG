"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { runEval } from "@/lib/api";
import type { EvalReport, EvalCaseResult } from "@/lib/api";

export default function EvalPage() {
  const [report, setReport] = useState<EvalReport | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<"all" | "passed" | "failed">("all");

  const handleRun = async () => {
    setIsRunning(true);
    setError("");
    try {
      const result = await runEval();
      setReport(result);
    } catch (e) {
      setError("Could not run evaluation. Make sure the backend is running.");
    }
    setIsRunning(false);
  };

  const filteredResults = report?.results.filter((r) => {
    if (filter === "passed") return r.passed;
    if (filter === "failed") return !r.passed;
    return true;
  }) ?? [];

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
              color: "var(--primary)",
              letterSpacing: "0.04em",
              marginBottom: 8,
            }}
          >
            EVAL SUITE
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 600, margin: 0 }}>
            Retrieval &amp; hallucination accuracy
          </h1>
          <p style={{ color: "var(--ink-500, #6B6D63)", marginTop: 8, maxWidth: 640 }}>
            Runs a fixed set of labeled situations through the live system and checks
            whether the correct law section was retrieved — and whether out-of-scope
            questions were correctly refused instead of answered.
          </p>
        </div>

        {/* Run button + summary */}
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
              <div style={{ fontWeight: 600, fontSize: 16 }}>Test set</div>
              <div style={{ color: "var(--ink-500, #6B6D63)", fontSize: 13 }}>
                12 labeled situations across 4 acts, including 3 out-of-scope checks
              </div>
            </div>
            <button
              onClick={handleRun}
              disabled={isRunning}
              className="btn-primary"
              style={{ minWidth: 160 }}
            >
              {isRunning ? "Running..." : report ? "Run again" : "Run evaluation"}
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
              <Stat label="Pass rate" value={`${report.pass_rate}%`} accent />
              <Stat label="Passed" value={`${report.passed} / ${report.total}`} />
              <Stat label="Failed" value={`${report.failed}`} warn={report.failed > 0} />
              <Stat
                label="Hallucination guard"
                value={`${report.hallucination_guard_passed} / ${report.hallucination_guard_total}`}
                warn={report.hallucination_guard_passed < report.hallucination_guard_total}
              />
            </div>
          )}
        </div>

        {/* Results */}
        {report && (
          <>
            <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
              {(["all", "passed", "failed"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 6,
                    border: "1px solid var(--border, #E4E2DA)",
                    background: filter === f ? "var(--primary-soft, #E4F0EC)" : "var(--bg-surface, #fff)",
                    color: filter === f ? "var(--primary, #2F6F5E)" : "var(--ink-900, #23241F)",
                    fontSize: 13,
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {f === "all" ? "All" : f === "passed" ? "Passed" : "Failed"}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filteredResults.map((r) => (
                <ResultCard key={r.id} result={r} />
              ))}
            </div>
          </>
        )}

        {!report && !isRunning && (
          <div
            style={{
              textAlign: "center",
              padding: "48px 24px",
              color: "var(--ink-500, #6B6D63)",
              fontSize: 14,
            }}
          >
            No results yet — click "Run evaluation" to test the live system.
          </div>
        )}

        <div style={{ marginTop: 32 }}>
          <Link href="/" className="btn-ghost">
            ← Home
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

function ResultCard({ result }: { result: EvalCaseResult }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        border: "1px solid var(--border, #E4E2DA)",
        borderRadius: 10,
        background: "var(--bg-surface, #fff)",
        padding: 16,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}
        onClick={() => setExpanded(!expanded)}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              padding: "2px 8px",
              borderRadius: 6,
              background: result.passed ? "var(--primary-soft, #E4F0EC)" : "#F6E4E1",
              color: result.passed ? "var(--primary, #2F6F5E)" : "var(--accent-rose, #B5564A)",
            }}
          >
            {result.passed ? "PASS" : "FAIL"}
          </span>
          <span style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 12, color: "var(--ink-500, #6B6D63)" }}>
            {result.id}
          </span>
          <span style={{ fontSize: 13, color: "var(--ink-900, #23241F)" }}>
            {result.situation.slice(0, 60)}...
          </span>
        </div>
        <span style={{ fontSize: 12, color: "var(--ink-500, #6B6D63)" }}>{expanded ? "Hide ▴" : "Details ▾"}</span>
      </div>

      {expanded && (
        <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border, #E4E2DA)", fontSize: 13 }}>
          <p style={{ margin: "0 0 8px" }}>
            <strong>Situation:</strong> {result.situation}
          </p>
          <p style={{ margin: "0 0 8px" }}>
            <strong>Reason:</strong> {result.reason}
          </p>
          <p style={{ margin: "0 0 8px" }}>
            <strong>Answer:</strong> {result.answer}
          </p>
          {result.citations.length > 0 && (
            <p style={{ margin: 0 }}>
              <strong>Citations:</strong> {result.citations.join(", ")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
