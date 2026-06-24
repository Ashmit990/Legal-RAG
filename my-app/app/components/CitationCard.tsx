"use client";

import { useState } from "react";

interface CitationCardProps {
  section: string;
  act: string;
  summary: string;
  fullText?: string;
  confidence?: "high" | "medium" | "low";
}

export default function CitationCard({ section, act, summary, fullText, confidence = "high" }: CitationCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="citation-card">
      <div className="citation-card__header">
        <div className="citation-card__meta">
          <span className="citation-stamp">{section}</span>
          <span className="citation-source">{act}</span>
        </div>
        {confidence && (
          <span className={`confidence-badge confidence-badge--${confidence}`}>
            {confidence === "high" ? "High relevance" : confidence === "medium" ? "Medium relevance" : "Low relevance"}
          </span>
        )}
      </div>
      <p className="citation-card__summary">"{summary}"</p>
      {fullText && (
        <div className="citation-card__expand">
          <button
            className="citation-expand-btn"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            <span>{expanded ? "Hide full section ▴" : "View full section ▾"}</span>
          </button>
          {expanded && (
            <div className="citation-card__full-text">
              <strong>Statute text:</strong> {fullText}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
