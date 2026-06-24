"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const FAQS = [
  {
    q: "Does this app store any of my information?",
    a: "No. Nothing you type is ever stored, logged, or sent to any database. The assistant runs entirely in your browser session — when you close the tab, all data is gone. We have no user accounts, no analytics tied to your content, and no third-party trackers that can read your input.",
  },
  {
    q: "Is this legal advice?",
    a: "No. This tool provides information based on publicly available Nepal statutes — the Labor Act, 2017, Tenancy Act, 2068, and Consumer Protection Act. It does not constitute legal representation or binding legal advice. For serious or complex situations, we recommend consulting a qualified lawyer or visiting the Nepal Bar Association.",
  },
  {
    q: "Where does the legal information come from?",
    a: "All legal content is sourced from the Nepal Law Commission (lawcommission.gov.np), which publishes the official text of Nepal's statutes. Every citation in the app links back to a specific section of the law, so you can verify it yourself.",
  },
  {
    q: "Can I use this in Nepali language?",
    a: "English is currently fully supported. Nepali (Devanagari) language support is in development and will be available in a future update. The typeface used (IBM Plex Sans) supports full Devanagari, so the transition will be smooth.",
  },
  {
    q: "Is this free to use?",
    a: "Yes, completely free. There are no subscriptions, no paywalls, and no premium tiers. This tool was built to be a public resource for workers and tenants in Nepal who cannot afford legal help.",
  },
  {
    q: "What laws does this cover?",
    a: "Currently: the Labor Act, 2017 (Shram Ain) and Tenancy Act, 2068. Consumer Protection Act and Right to Information Act coverage is planned for a future release.",
  },
  {
    q: "How accurate is the information?",
    a: "The app retrieves exact sections from the Nepal Law Commission's official documents and presents them with citations you can verify. However, laws can be amended, and specific situations may require professional interpretation. Always cross-check important decisions with a qualified legal professional.",
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="page-root">
      <Navbar />

      <main className="about-main">
        {/* ── Premium Hero ── */}
        <div className="about-hero">
          <div className="about-hero__glow" />
          <div className="section-container about-hero__inner">
            <div className="about-hero__content">
              <span className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Privacy & Principles
              </span>
              <h1 className="about-hero__title">
                Built for <span className="text-primary-color">people</span>,<br />
                not for profit.
              </h1>
              <p className="about-hero__sub">
                A free, open-source tool designed to help workers and tenants in Nepal 
                understand their legal rights. Built with a "privacy-first" architecture 
                where your data never outlives your session.
              </p>
              <div className="about-hero__actions">
                <Link href="/complaint" className="btn-primary">
                  Start the assistant
                  <span className="btn-primary__arrow">→</span>
                </Link>
                <div className="trust-strip__item" style={{ border: "none", background: "transparent" }}>
                  <span className="trust-strip__icon">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><polyline points="9 11 11 13 15 9" />
                    </svg>
                  </span>
                  <span style={{ fontSize: "12px", fontWeight: 600, color: "var(--ink-400)" }}>Verified Statutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="section-container">
          <div className="about-layout">

            {/* ── Privacy Architecture ── */}
            <section className="about-section" aria-labelledby="privacy-heading">
              <div className="section-header--center">
                <span className="section-eyebrow">Architecture</span>
                <h2 className="section-title" id="privacy-heading">Privacy by Design</h2>
                <p className="section-sub">We don't just have a privacy policy; we have a privacy-first system architecture.</p>
              </div>

              <div className="privacy-grid">
                <div className="privacy-card">
                  <div className="privacy-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 11 11 13 15 9"/>
                    </svg>
                  </div>
                  <h3 className="privacy-card__title">Zero Data Retention</h3>
                  <p className="privacy-card__text">Your situation, name, and employer details exist only in your browser's temporary memory. Once the tab is closed, the data is gone forever.</p>
                </div>
                
                <div className="privacy-card">
                  <div className="privacy-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                  <h3 className="privacy-card__title">No Accounts</h3>
                  <p className="privacy-card__text">No email, no sign-up, no profiles. We believe legal information should be accessible without trading your personal identity.</p>
                </div>

                <div className="privacy-card">
                  <div className="privacy-card__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                    </svg>
                  </div>
                  <h3 className="privacy-card__title">Local Processing</h3>
                  <p className="privacy-card__text">Logic and analysis happen as close to you as possible. We use open government data from the Nepal Law Commission as our source of truth.</p>
                </div>
              </div>
            </section>

            <div className="about-divider" />

            {/* ── Modern Timeline ── */}
            <section className="about-section" aria-labelledby="how-heading">
              <div className="section-header">
                <span className="section-eyebrow">How it works</span>
                <h2 className="section-title" id="how-heading">The Legal Engine</h2>
                <p className="section-sub">Every claim is grounded in a specific, retrievable section of Nepal's statutes.</p>
              </div>

              <div className="modern-timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"><span /></div>
                  <div className="timeline-content">
                    <span className="timeline-step">Step 01</span>
                    <h3 className="timeline-title">Natural Language Description</h3>
                    <p className="timeline-text">Describe your issue in plain English or Nepali. No legal jargon or formal phrasing required.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"><span /></div>
                  <div className="timeline-content">
                    <span className="timeline-step">Step 02</span>
                    <h3 className="timeline-title">Intelligent Classification</h3>
                    <p className="timeline-text">The engine identifies whether your issue falls under the Labor Act, Tenancy Act, or other relevant statutes.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"><span /></div>
                  <div className="timeline-content">
                    <span className="timeline-step">Step 03</span>
                    <h3 className="timeline-title">Statute Retrieval</h3>
                    <p className="timeline-text">Our system cross-references your description against a digitised database of Nepal's laws to find matching citations.</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"><span /></div>
                  <div className="timeline-content">
                    <span className="timeline-step">Step 04</span>
                    <h3 className="timeline-title">Actionable Output</h3>
                    <p className="timeline-text">Receive a tailored action plan and a formal demand letter ready to be downloaded and sent.</p>
                  </div>
                </div>
              </div>
            </section>

            <div className="about-divider" />

            {/* ── Data Sources ── */}
            <section className="about-section" aria-labelledby="sources-heading">
              <div className="section-header">
                <span className="section-eyebrow">Data Integrity</span>
                <h2 className="section-title" id="sources-heading">Our Sources</h2>
                <p className="section-sub">We strictly use official documents published by the Nepal Law Commission.</p>
              </div>

              <div className="sources-grid">
                {[
                  { act: "Labor Act, 2074 (2017)", nepali: "श्रम ऐन, २०७४", status: "Active", coverage: "Full" },
                  { act: "Tenancy Act, 2068", nepali: "घरभाडा ऐन, २०६८", status: "Active", coverage: "Full" },
                  { act: "Consumer Protection Act", nepali: "उपभोक्ता संरक्षण ऐन", status: "Planned", coverage: "Coming soon" },
                  { act: "Right to Information Act", nepali: "सूचनाको हक सम्बन्धी ऐन", status: "Planned", coverage: "Coming soon" },
                ].map((s) => (
                  <div key={s.act} className="source-card">
                    <div className="source-card__main">
                      <span className="source-card__name">{s.act}</span>
                      <span className="source-card__nepali">{s.nepali}</span>
                    </div>
                    <div className="source-card__footer">
                      <span className={`source-badge ${s.status === "Active" ? "source-badge--active" : "source-badge--planned"}`}>
                        {s.coverage}
                      </span>
                      <span className="source-card__link">Official PDF →</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="about-divider" />

            {/* ── FAQ ── */}
            <section className="about-section" aria-labelledby="faq-heading">
              <div className="section-header--center">
                <span className="section-eyebrow">FAQ</span>
                <h2 className="section-title" id="faq-heading">Common Questions</h2>
              </div>
              
              <div className="premium-faq">
                {FAQS.map((faq, i) => (
                  <div key={i} className={`faq-card ${openFaq === i ? "faq-card--open" : ""}`}>
                    <button
                      className="faq-card__trigger"
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      aria-expanded={openFaq === i}
                    >
                      <span>{faq.q}</span>
                      <svg className="faq-card__chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9"/>
                      </svg>
                    </button>
                    {openFaq === i && (
                      <div className="faq-card__answer animate-in">
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* ── Final CTA ── */}
            <section className="about-cta-premium">
              <div className="about-cta__glow" />
              <div className="about-cta__inner">
                <h2 className="about-cta__title">Check your rights today.</h2>
                <p className="about-cta__sub">It takes less than 5 minutes to get a personalised legal assessment and action plan.</p>
                <div className="about-cta__actions">
                  <Link href="/complaint" className="btn-primary btn-primary--lg">
                    Start Assistant
                    <span className="btn-primary__arrow">→</span>
                  </Link>
                  <Link href="/rights" className="btn-ghost btn-ghost--lg">Browse Library</Link>
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
