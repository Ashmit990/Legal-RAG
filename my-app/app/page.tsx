"use client";

import Link from "next/link";
import React, { useState } from "react";
import CategoryCard, { type Category } from "./components/CategoryCard";
import QuickLinks from "./components/QuickLinks";

/* ─── Premium SVG Icons ────────────────────────────────────────────────────── */
const Icons = {
  Logo: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
      <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
      <circle cx="8" cy="12" r="2" />
      <path d="M12 12h.01" />
      <path d="M4 12h.01" />
    </svg>
  ),
  Wages: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  Termination: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="95" y1="15" x2="15" y2="15" />
      <line x1="12" y1="12" x2="12" y2="18" />
      <path d="M8 15h8" />
    </svg>
  ),
  Hours: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  Tenancy: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  Other: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Lock: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  ),
  ShieldCheck: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 11 11 13 15 9" />
    </svg>
  ),
  Sparkles: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z" />
    </svg>
  ),
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Clear: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
};

/* ─── Data ────────────────────────────────────────────────────────────────── */
const categories: {
  id: Category; label: string; description: string;
  icon: React.ReactNode; tagBg: string; tagText: string;
}[] = [
  {
    id: "wages-pay", label: "Wages & pay",
    description: "Unpaid wages, salary deductions, overtime calculations, or minimum-wage disputes.",
    icon: <Icons.Wages />, tagBg: "var(--tag-wages-bg)", tagText: "var(--tag-wages-text)",
  },
  {
    id: "termination-notice", label: "Termination & notice",
    description: "Unfair dismissal, required notice periods, severance pay, or forced resignation rules.",
    icon: <Icons.Termination />, tagBg: "var(--tag-termination-bg)", tagText: "var(--tag-termination-text)",
  },
  {
    id: "working-hours-leave", label: "Working hours & leave",
    description: "Overtime limits, mandatory rest days, annual, sick, or maternity leave rights.",
    icon: <Icons.Hours />, tagBg: "var(--tag-hours-bg)", tagText: "var(--tag-hours-text)",
  },
  {
    id: "tenancy-deposits", label: "Tenancy & deposits",
    description: "Unlawful rent increases, security deposit disputes, eviction notice timelines, or landlord repairs.",
    icon: <Icons.Tenancy />, tagBg: "var(--tag-tenancy-bg)", tagText: "var(--tag-tenancy-text)",
  },
  {
    id: "something-else", label: "Something else",
    description: "Workplace safety conditions, discrimination, contract disputes, or other legal issues.",
    icon: <Icons.Other />, tagBg: "var(--tag-other-bg)", tagText: "var(--tag-other-text)",
  },
];

const steps = [
  {
    n: "01",
    title: "Describe your situation",
    body: "Write a few sentences about what happened. Use plain language — no legal terms required.",
  },
  {
    n: "02",
    title: "Get instant legal rights",
    body: "We reference the exact sections of Nepal's Labor Act or Tenancy Act that protect your specific case.",
  },
  {
    n: "03",
    title: "Take direct action",
    body: "Download a step-by-step resolution plan and generate a formal letter to send to your employer or landlord.",
  },
];

const trustBadges = [
  { icon: <Icons.ShieldCheck />, text: "Labor Act & Tenancy Act" },
  { icon: <Icons.Lock />, text: "Zero Data Retained" },
  { icon: <Icons.Sparkles />, text: "Always Free & Open" },
];

/* ─── Page ────────────────────────────────────────────────────────────────── */
export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = categories.filter((cat) => {
    const q = searchQuery.toLowerCase();
    return (
      cat.label.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q)
    );
  });

  return (
    <div className="lp-root">

      {/* ══════════════════════════════════════════════════════════════
          NAVBAR / HEADER
      ══════════════════════════════════════════════════════════════ */}
      <header className="lp-header">
        <div className="lp-header__inner">
          <Link href="/" className="logo">
            <span className="logo__icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
                <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
                <circle cx="8" cy="12" r="2" />
                <path d="M12 12h.01" />
                <path d="M4 12h.01" />
              </svg>
            </span>
            <span className="logo__text">
              Know Your <span className="text-primary-color">Rights</span>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Main navigation">
            <Link href="/rights" className="nav-link">Rights Library</Link>
            <Link href="/calculator" className="nav-link">Notice Calculator</Link>
            <Link href="/about" className="nav-link">Privacy &amp; About</Link>
            <Link href="/complaint" className="nav-cta">Start Assistant →</Link>
          </nav>
        </div>
      </header>

      {/* ══════════════════════════════════════════════════════════════
          HERO (Split 2-Column Layout)
      ══════════════════════════════════════════════════════════════ */}
      <section className="hero">
        <div className="hero-container hero__layout">
          
          {/* Left Column: Copy & CTAs */}
          <div className="hero__content">
            <div className="hero__eyebrow-container">
              <span className="hero__eyebrow">Nepal Legal Assistant</span>
            </div>
            
            <h1 className="hero__title">
              Know your rights at work or home. <br />
              <span className="hero__title-accent">Resolve disputes safely.</span>
            </h1>
            
            <p className="hero__sub">
              Describe your work or housing issue. Get matching citations under Nepal's 
              Labor and Tenancy acts, a step-by-step action plan, and a formal letter to assert your rights. 
              No signup, no fees, and nothing is saved.
            </p>

            <div className="hero__actions">
              <Link href="/complaint" className="btn-primary" id="hero-cta">
                Describe your situation
                <span className="btn-primary__arrow">→</span>
              </Link>
              <Link href="/rights" className="btn-ghost" id="hero-rights">
                Browse rights library
              </Link>
            </div>

            <ul className="trust-strip" aria-label="Trust indicators">
              {trustBadges.map((b, i) => (
                <li key={i} className="trust-strip__item">
                  <span className="trust-strip__icon" aria-hidden="true">{b.icon}</span>
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Premium CSS UI Preview Mockup */}
          <div className="hero__preview" aria-hidden="true">
            <div className="preview-card-stack">
              
              {/* Card 1: Step Checklist Preview */}
              <div className="preview-card preview-card--checklist">
                <div className="preview-card__badge">Your Action Plan</div>
                <h4 className="preview-card__title">Step 2: Written Claim</h4>
                <p className="preview-card__text">Submit a formal notice requesting unpaid salaries.</p>
                <div className="preview-checklist">
                  <div className="preview-checklist__item checked">
                    <span className="check-box">✓</span>
                    <span>Review wages owed (Labor Act, §34)</span>
                  </div>
                  <div className="preview-checklist__item">
                    <span className="check-box"></span>
                    <span>Generate formal demand letter</span>
                  </div>
                </div>
              </div>

              {/* Card 2: Citation Reference Card Preview (Signature Element) */}
              <div className="preview-card preview-card--citation">
                <div className="citation-header">
                  <span className="citation-stamp">§12(2)</span>
                  <span className="citation-source">Labor Act, 2017</span>
                </div>
                <p className="citation-summary">"Employers must give 30 days notice or pay equivalent wages before termination."</p>
                <div className="citation-expand">
                  <div className="citation-expanded-text">
                    <strong>Statute Text:</strong> Where an employer terminates the employment of an employee... the employer shall pay salary of the notice period.
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          HOW IT WORKS (Modern Steps)
      ══════════════════════════════════════════════════════════════ */}
      <section className="how-section" aria-labelledby="how-heading">
        <div className="section-container">
          <header className="section-header section-header--center">
            <p className="section-eyebrow">Clear Process</p>
            <h2 className="section-title" id="how-heading">How the assistant works</h2>
            <p className="section-sub">Simple, secure guidance in minutes without any legal jargon.</p>
          </header>

          <ol className="steps-grid" aria-label="Steps">
            {steps.map((s) => (
              <li key={s.n} className="step-card">
                <div className="step-card__top">
                  <span className="step-card__num" aria-hidden="true">{s.n}</span>
                </div>
                <h3 className="step-card__title">{s.title}</h3>
                <p className="step-card__body">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          CATEGORY SELECTION (Dynamic Grid & Interactive Filter)
      ══════════════════════════════════════════════════════════════ */}
      <section className="cats-section" aria-labelledby="cats-heading">
        <div className="section-container">
          <header className="section-header section-header--center">
            <p className="section-eyebrow">Start Here</p>
            <h2 className="section-title" id="cats-heading">Select your situation to begin</h2>
            <p className="section-sub">Choose a category to pre-fill the assistant wizard with tailored rights recommendations.</p>
            
            {/* Interactive Search Bar for Superior UX */}
            <div className="search-bar">
              <span className="search-bar__icon"><Icons.Search /></span>
              <input
                type="text"
                placeholder="Search issues (e.g. salary, eviction, leave)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-bar__input"
                aria-label="Search situations"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="search-bar__clear"
                  title="Clear search"
                  aria-label="Clear search"
                >
                  <Icons.Clear />
                </button>
              )}
            </div>
          </header>

          {filteredCategories.length > 0 ? (
            <ul className="cats-grid" role="list">
              {filteredCategories.map((cat) => (
                <li key={cat.id} className="fade-in-item">
                  <CategoryCard {...cat} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="cats-empty-state">
              <p>We couldn't find a matching category for "{searchQuery}".</p>
              <button onClick={() => setSearchQuery("")} className="btn-reset">
                Reset search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          FOOTER / FOOTER LINKS
      ══════════════════════════════════════════════════════════════ */}
      <footer className="lp-footer">
        <div className="section-container">
          <div className="lp-footer__grid">
            
            {/* Column 1: Brand details */}
            <div className="lp-footer__col lp-footer__col--brand">
              <div className="logo logo--footer">
                <span className="logo__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
                    <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
                    <circle cx="8" cy="12" r="2" />
                    <path d="M12 12h.01" />
                    <path d="M4 12h.01" />
                  </svg>
                </span>
                <span className="logo__text">
                  Know Your <span className="text-primary-color">Rights</span>
                </span>
              </div>
              <p className="lp-footer__desc">
                Empowering workers and tenants in Nepal. Understand your rights, calculate legal notice pay, and resolve disputes safely.
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="lp-footer__col">
              <h4 className="lp-footer__title">Tools &amp; Resources</h4>
              <nav aria-label="Footer Navigation">
                <ul className="footer-links">
                  <li><Link href="/rights" className="footer-link">Rights Library</Link></li>
                  <li><Link href="/calculator" className="footer-link">Notice Calculator</Link></li>
                  <li><Link href="/about" className="footer-link">Privacy &amp; About</Link></li>
                  <li><Link href="/complaint" className="footer-link">Complaint Wizard</Link></li>
                </ul>
              </nav>
            </div>

            {/* Column 3: Legal Notice */}
            <div className="lp-footer__col lp-footer__col--notice">
              <h4 className="lp-footer__title">Legal Notice</h4>
              <p className="lp-footer__disclaimer">
                This assistant provides information based on public Nepal statutes (Labor Act, 2017 &amp; Tenancy Act, 2068). It does not constitute legal representation or binding legal advice.
              </p>
            </div>

          </div>

          {/* Bottom copyright & utility link strip */}
          <div className="lp-footer__bottom">
            <p className="lp-footer__copyright">
              &copy; {new Date().getFullYear()} Know Your Rights Nepal. Created for community support.
            </p>
            <div className="lp-footer__utility-links">
              <Link href="/about" className="footer-link footer-link--utility">Privacy Policy</Link>
              <span className="bullet-dot" aria-hidden="true">&bull;</span>
              <Link href="/about" className="footer-link footer-link--utility">Terms of Service</Link>
              <span className="bullet-dot" aria-hidden="true">&bull;</span>
              <Link href="/about" className="footer-link footer-link--utility">Contact Support</Link>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
