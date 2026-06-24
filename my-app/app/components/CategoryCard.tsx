"use client";

import Link from "next/link";
import React from "react";

export type Category =
  | "wages-pay"
  | "termination-notice"
  | "working-hours-leave"
  | "tenancy-deposits"
  | "something-else";

interface CategoryCardProps {
  id:          Category;
  label:       string;
  description: string;
  icon:        React.ReactNode;
  tagBg:       string;
  tagText:     string;
}

export default function CategoryCard({
  id,
  label,
  description,
  icon,
  tagBg,
  tagText,
}: CategoryCardProps) {
  const href = `/complaint?category=${id}`;

  return (
    <Link
      href={href}
      className="cat-card"
      aria-label={`Start with ${label}`}
      onClick={() => console.log(`Category selected: ${id}`)}
    >
      <div className="cat-card__header">
        <span
          className="cat-card__pill"
          style={{ backgroundColor: tagBg, color: tagText }}
          aria-hidden="true"
        >
          <span className="cat-card__pill-icon">{icon}</span>
          <span>{label}</span>
        </span>
      </div>

      <h3 className="cat-card__title">{label}</h3>
      <p className="cat-card__desc">{description}</p>

      <span className="cat-card__cta" aria-hidden="true">
        <span>Get started</span>
        <span className="cat-card__arrow">
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12l5-5-5-5" />
          </svg>
        </span>
      </span>
    </Link>
  );
}
