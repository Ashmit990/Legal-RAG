"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CitationCard from "../components/CitationCard";

/* ─── Data ─── */
const TOPICS = [
  {
    id: "wages",
    label: "Wages & Pay",
    emoji: "💰",
    color: "var(--tag-wages-text)",
    subtopics: ["Minimum wage", "Overtime pay", "Salary delays", "Deductions"],
  },
  {
    id: "termination",
    label: "Termination & Notice",
    emoji: "📄",
    color: "var(--tag-termination-text)",
    subtopics: ["Notice period", "Wrongful dismissal", "Severance", "Forced resignation"],
  },
  {
    id: "leave",
    label: "Working Hours & Leave",
    emoji: "🕐",
    color: "var(--tag-hours-text)",
    subtopics: ["Annual leave", "Sick leave", "Maternity leave", "Rest days"],
  },
  {
    id: "tenancy",
    label: "Tenancy & Deposits",
    emoji: "🏠",
    color: "var(--tag-tenancy-text)",
    subtopics: ["Deposit return", "Eviction notice", "Rent increases", "Landlord repairs"],
  },
  {
    id: "safety",
    label: "Safety & Conditions",
    emoji: "🛡️",
    color: "var(--tag-other-text)",
    subtopics: ["Unsafe workplace", "Harassment", "Discrimination", "Health & safety"],
  },
];

const CONTENT: Record<string, {
  title: string;
  intro: string;
  points: { heading: string; text: string; citations: { section: string; act: string; summary: string; fullText?: string; confidence: "high" | "medium" | "low" }[] }[];
}> = {
  wages: {
    title: "Wages & Pay Rights",
    intro: "Under Nepal's Labor Act, 2017, workers have clear rights about when and how they must be paid. Here is what the law says.",
    points: [
      {
        heading: "When must wages be paid?",
        text: "Your employer must pay your salary by the last working day of each month. If they delay, they owe you 10% annual interest on the amount due.",
        citations: [
          { section: "§34", act: "Labor Act, 2017", summary: "Wages must be paid within the last day of each month. Delay attracts 10% interest.", fullText: "An employer shall pay the remuneration to the workers within the last day of each month. Where an employer fails to pay the remuneration within the stipulated time, the employer shall pay interest at the rate of 10% per annum on the arrear amount.", confidence: "high" },
        ],
      },
      {
        heading: "What is the minimum wage?",
        text: "The Government of Nepal sets the minimum wage through the Nepal Gazette. As of 2023, the minimum wage is NPR 15,000/month for unskilled workers. Your employer cannot pay below this amount.",
        citations: [
          { section: "§23", act: "Labor Act, 2017", summary: "Employers must pay at least the government-set minimum wage.", fullText: "An employer shall pay at least the minimum remuneration fixed by the Government of Nepal to any worker employed by the employer.", confidence: "high" },
        ],
      },
      {
        heading: "Can my employer make deductions from my salary?",
        text: "Only specific, lawful deductions are permitted — such as provident fund contributions, taxes, or amounts authorised by you in writing. Arbitrary deductions are illegal.",
        citations: [
          { section: "§36", act: "Labor Act, 2017", summary: "Only lawful deductions (PF, tax, written consent) are permitted.", confidence: "medium" },
        ],
      },
      {
        heading: "Overtime pay",
        text: "If you work beyond 8 hours per day or 48 hours per week, your employer must pay 1.5× your regular hourly rate for overtime hours.",
        citations: [
          { section: "§28", act: "Labor Act, 2017", summary: "Overtime must be paid at 1.5× the regular hourly rate.", fullText: "Where a worker works for more than 8 hours in a day, the employer shall pay remuneration at one and half times the normal rate for such extra hours.", confidence: "high" },
        ],
      },
    ],
  },
  termination: {
    title: "Termination & Notice Rights",
    intro: "Nepal's Labor Act sets strict rules for how employment can be ended. Knowing these protects you from unfair dismissal.",
    points: [
      {
        heading: "How much notice must I receive?",
        text: "If you have worked continuously for more than 6 months, your employer must give at least 30 days written notice before termination — or pay you 30 days' salary instead.",
        citations: [
          { section: "§12(2)", act: "Labor Act, 2017", summary: "30 days written notice or salary in lieu is required before termination.", fullText: "Where an employer terminates the employment of an employee who has been employed continuously for more than six months, the employer shall give written notice of at least thirty days or pay salary in lieu of notice.", confidence: "high" },
        ],
      },
      {
        heading: "What counts as wrongful dismissal?",
        text: "Termination without just cause, without notice, or in retaliation for raising a complaint is unlawful. Common wrongful dismissal situations include dismissal for joining a union, taking sick leave, or reporting safety violations.",
        citations: [
          { section: "§50", act: "Labor Act, 2017", summary: "Termination must be for a valid cause — arbitrary dismissal is unlawful.", confidence: "high" },
        ],
      },
      {
        heading: "Am I entitled to severance pay (retirement benefit)?",
        text: "Workers who complete 1 year of continuous service are entitled to severance pay of 1 month's salary per year of service when employment ends.",
        citations: [
          { section: "§63", act: "Labor Act, 2017", summary: "1 month's salary per year of service as severance on termination.", fullText: "Upon the termination of employment, a worker who has worked continuously for one year shall be entitled to retirement benefit at the rate of one month's remuneration for each year of service.", confidence: "high" },
        ],
      },
    ],
  },
  leave: {
    title: "Working Hours & Leave Rights",
    intro: "The Labor Act guarantees minimum rest and leave entitlements for all workers. These cannot be waived or reduced by your employer.",
    points: [
      {
        heading: "Maximum working hours",
        text: "You cannot be required to work more than 8 hours per day or 48 hours per week without overtime pay. You are also entitled to at least one rest day per week.",
        citations: [
          { section: "§27", act: "Labor Act, 2017", summary: "Maximum 8 hours per day, 48 hours per week. One rest day per week mandatory.", confidence: "high" },
        ],
      },
      {
        heading: "Annual leave",
        text: "After completing one year of service, you are entitled to 1 day of paid annual leave for every 20 working days — equivalent to about 13 days per year.",
        citations: [
          { section: "§31", act: "Labor Act, 2017", summary: "1 day paid annual leave for every 20 working days after 1 year of service.", confidence: "high" },
        ],
      },
      {
        heading: "Sick leave",
        text: "You are entitled to 12 days of paid sick leave per year. After exhausting sick leave, you may take half-pay sick leave.",
        citations: [
          { section: "§32", act: "Labor Act, 2017", summary: "12 days paid sick leave per year.", confidence: "high" },
        ],
      },
      {
        heading: "Maternity leave",
        text: "Female workers are entitled to 98 days of maternity leave — 60 days with full pay and the remaining with half pay. Paternity leave of 15 days with full pay is also available.",
        citations: [
          { section: "§45", act: "Labor Act, 2017", summary: "98 days maternity leave (60 full pay). 15 days paternity leave.", fullText: "A female worker shall be entitled to maternity leave of ninety-eight days. The employer shall pay full remuneration for sixty days of such leave.", confidence: "high" },
        ],
      },
    ],
  },
  tenancy: {
    title: "Tenancy & Deposit Rights",
    intro: "Nepal's Tenancy Act (Guthi / Rajkiya) and Housing-related acts provide protections for tenants. Key rights include deposit protection and eviction procedures.",
    points: [
      {
        heading: "How long does a landlord have to return my deposit?",
        text: "Your landlord must return your security deposit within 15 days of vacating the property, minus any legitimate deductions for damages (not normal wear and tear).",
        citations: [
          { section: "§14", act: "Tenancy Act, 2068", summary: "Deposit must be returned within 15 days of vacating, minus legitimate damages.", confidence: "high" },
        ],
      },
      {
        heading: "Eviction notice period",
        text: "Before evicting a tenant, the landlord must give written notice. The notice period depends on the lease term — typically 1 month for month-to-month tenancies.",
        citations: [
          { section: "§12", act: "Tenancy Act, 2068", summary: "Written eviction notice required — typically 1 month for month-to-month tenancies.", confidence: "medium" },
        ],
      },
      {
        heading: "Can my landlord increase rent arbitrarily?",
        text: "Rent increases must be in line with any agreed clause in your rental contract. Sudden or excessive increases without agreement may be challenged.",
        citations: [
          { section: "§8", act: "Tenancy Act, 2068", summary: "Rent may only be increased per the contract terms or mutual agreement.", confidence: "medium" },
        ],
      },
    ],
  },
  safety: {
    title: "Workplace Safety & Conditions",
    intro: "Every worker has a right to a safe workplace. The Labor Act imposes duties on employers to maintain safe conditions.",
    points: [
      {
        heading: "Employer duty to provide a safe workplace",
        text: "Your employer is legally required to provide a safe work environment, necessary protective equipment, and training on hazards. They cannot ask you to work in conditions that endanger your life.",
        citations: [
          { section: "§44", act: "Labor Act, 2017", summary: "Employers must maintain safe conditions and provide protective equipment.", confidence: "high" },
        ],
      },
      {
        heading: "Right to refuse unsafe work",
        text: "You have the right to refuse work that poses an immediate and serious danger to your life or health, without facing dismissal or penalty.",
        citations: [
          { section: "§44(3)", act: "Labor Act, 2017", summary: "Workers may refuse dangerous work without penalty.", confidence: "high" },
        ],
      },
      {
        heading: "Harassment and discrimination",
        text: "Workplace harassment and discrimination on the basis of gender, caste, religion, or disability are prohibited. You may file a complaint with the Labor Office.",
        citations: [
          { section: "§7", act: "Labor Act, 2017", summary: "Discrimination and harassment in the workplace are prohibited.", confidence: "high" },
        ],
      },
    ],
  },
};

export default function RightsPage() {
  const [activeTopic, setActiveTopic] = useState("wages");
  const [mobileOpen, setMobileOpen] = useState(false);

  const content = CONTENT[activeTopic];
  const activeMeta = TOPICS.find((t) => t.id === activeTopic);

  return (
    <div className="page-root">
      <Navbar />

      <main className="rights-main">
        {/* ── Premium Hero ── */}
        <div className="rights-hero-premium">
          <div className="rights-hero__glow" />
          <div className="section-container">
            <div className="rights-hero__content">
              <span className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Statutory Resource
              </span>
              <h1 className="rights-hero__title-premium">Nepal Rights <span className="text-primary-color">Library.</span></h1>
              <p className="rights-hero__sub-premium">
                A comprehensive database of worker and tenant rights under Nepal's 
                Labor Act, 2017 and Tenancy Act. Verified, plain-language legal guidance.
              </p>
            </div>
          </div>
        </div>

        <div className="section-container">
          <div className="rights-grid-premium">

            {/* ── Sidebar ── */}
            <aside className="rights-sidebar-premium">
              <div className="sidebar-label-premium">Browse by Category</div>
              <nav className="sidebar-nav-premium" aria-label="Rights topics">
                {TOPICS.map((topic) => (
                  <button
                    key={topic.id}
                    className={`sidebar-item-premium ${activeTopic === topic.id ? "sidebar-item--active" : ""}`}
                    onClick={() => { setActiveTopic(topic.id); setMobileOpen(false); }}
                    style={{ "--topic-accent": topic.color } as React.CSSProperties}
                  >
                    <div className="sidebar-item__main">
                      <span className="sidebar-item__emoji-premium">{topic.emoji}</span>
                      <span className="sidebar-item__label-premium">{topic.label}</span>
                    </div>
                    {activeTopic === topic.id && (
                      <div className="sidebar-item__active-indicator" />
                    )}
                  </button>
                ))}
              </nav>

              <div className="sidebar-assistant-card">
                <div className="assistant-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                </div>
                <h4 className="assistant-card__title">Specific situation?</h4>
                <p className="assistant-card__text">Get a tailored rights assessment in minutes.</p>
                <Link href="/complaint" className="btn-primary assistant-card__btn" id="rights-start-assistant">
                  Start Assistant
                </Link>
              </div>
            </aside>

            {/* ── Mobile Nav ── */}
            <div className="rights-mobile-nav-premium">
              <button className="mobile-toggle-premium" onClick={() => setMobileOpen(!mobileOpen)} id="mobile-topic-toggle">
                <div className="mobile-toggle__left">
                  <span className="mobile-toggle__emoji">{activeMeta?.emoji}</span>
                  <span className="mobile-toggle__label">{activeMeta?.label}</span>
                </div>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
              {mobileOpen && (
                <div className="mobile-menu-premium">
                  {TOPICS.map((t) => (
                    <button key={t.id} className={`mobile-option-premium ${activeTopic === t.id ? "mobile-option--active" : ""}`}
                      onClick={() => { setActiveTopic(t.id); setMobileOpen(false); }}>
                      <span className="mobile-option__emoji">{t.emoji}</span>
                      <span className="mobile-option__label">{t.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* ── Content ── */}
            <article className="rights-content-premium" key={activeTopic}>
              <header className="rights-content__header-premium">
                <div className="content-header__icon" style={{ background: activeMeta?.color.replace("text", "bg") || "var(--primary-soft)" }}>
                  {activeMeta?.emoji}
                </div>
                <div className="content-header__info">
                  <span className="content-header__eyebrow">Nepal Legal Database</span>
                  <h2 className="content-header__title">{content.title}</h2>
                </div>
              </header>

              <div className="rights-content__intro-premium">
                <p>{content.intro}</p>
              </div>

              <div className="rights-sections-stack">
                {content.points.map((point, i) => (
                  <section key={i} className="rights-section-premium animate-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="section-premium__header">
                      <div className="section-premium__num">0{i+1}</div>
                      <h3 className="section-premium__heading">{point.heading}</h3>
                    </div>
                    <p className="section-premium__text">{point.text}</p>
                    <div className="section-premium__citations">
                      {point.citations.map((cite, j) => (
                        <CitationCard key={j} {...cite} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <div className="rights-content__footer-premium">
                <div className="callout callout--info">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p>
                    This library provides general information based on current statutes. 
                    Laws are subject to amendment. For legal advice on a specific case, 
                    please consult a licensed legal professional.
                  </p>
                </div>
              </div>
            </article>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
