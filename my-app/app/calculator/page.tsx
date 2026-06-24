"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

/* ─── Calculation Logic ─── */
function calcNotice(months: number, salary: number, noticeDays: number) {
  // Under Labor Act §12(2): 30 days notice required for >6 months service
  const requiredNoticeDays = months >= 6 ? 30 : 15;
  const dailySalary = salary / 30;
  const noticePay = Math.max(0, requiredNoticeDays - noticeDays) * dailySalary;
  const severancePay = months >= 12 ? Math.floor(months / 12) * salary : 0;
  const gratuity = months >= 12 ? (salary * (months / 12) * 8.33) / 100 : 0;

  return {
    requiredNoticeDays,
    noticePay: Math.round(noticePay),
    severancePay: Math.round(severancePay),
    gratuity: Math.round(gratuity),
    total: Math.round(noticePay + severancePay),
    eligible: months >= 6,
  };
}

function monthsBetween(start: string, end: string): number {
  if (!start || !end) return 0;
  const s = new Date(start);
  const e = new Date(end);
  return Math.max(0, (e.getFullYear() - s.getFullYear()) * 12 + (e.getMonth() - s.getMonth()));
}

export default function CalculatorPage() {
  const [form, setForm] = useState({
    startDate: "",
    endDate: new Date().toISOString().split("T")[0],
    salary: "",
    noticeDays: "0",
    workerType: "regular",
  });
  const [result, setResult] = useState<ReturnType<typeof calcNotice> | null>(null);

  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const handleCalc = (e: React.FormEvent) => {
    e.preventDefault();
    const months = monthsBetween(form.startDate, form.endDate);
    const salary = Number(form.salary);
    const noticeDays = Number(form.noticeDays);
    if (!form.startDate || salary <= 0) return;
    setResult(calcNotice(months, salary, noticeDays));
  };

  const totalMonths = monthsBetween(form.startDate, form.endDate);

  return (
    <div className="page-root">
      <Navbar />

      <main className="calc-main">
        {/* ── Premium Hero ── */}
        <div className="calc-hero">
          <div className="calc-hero__glow" />
          <div className="section-container">
            <div className="calc-hero__content">
              <span className="hero__eyebrow">
                <span className="hero__eyebrow-dot" />
                Financial Assessment
              </span>
              <h1 className="calc-hero__title">Notice Pay <span className="text-primary-color">Calculator.</span></h1>
              <p className="calc-hero__sub">
                Quickly estimate your legal entitlement for notice pay and severance 
                under the Labor Act, 2017. Precise, private, and grounded in law.
              </p>
              
              <div className="callout callout--info animate-in" style={{ maxWidth: "600px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
                <p>This provides a <strong>legal estimate</strong> based on standard statutes. For a full situation analysis including leave and overtime, use our main assistant.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="section-container">
          <div className="calc-grid">

            {/* Form Column */}
            <div className="calc-form-column">
              <form className="calc-card-premium animate-in" onSubmit={handleCalc} id="calc-form">
                <div className="calc-card__header">
                  <h2 className="calc-card__title">Employment Details</h2>
                  <p className="calc-card__sub">Enter your details exactly as per your contract or last payslip.</p>
                </div>

                <div className="calc-form-body">
                  <div className="wfield">
                    <label className="wfield__label" htmlFor="c-start">Employment Start Date</label>
                    <input id="c-start" className="wfield__input" type="date" required
                      max={form.endDate}
                      value={form.startDate} onChange={(e) => set("startDate", e.target.value)} />
                  </div>

                  <div className="wfield">
                    <label className="wfield__label" htmlFor="c-end">Last Working Day</label>
                    <input id="c-end" className="wfield__input" type="date"
                      value={form.endDate} onChange={(e) => set("endDate", e.target.value)} />
                    {totalMonths > 0 && (
                      <div className="wfield__hint-premium">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                        <span>
                          {Math.floor(totalMonths / 12) > 0 && `${Math.floor(totalMonths / 12)}y `}
                          {totalMonths % 12 > 0 && `${totalMonths % 12}m`} of continuous service
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="wfield">
                    <label className="wfield__label" htmlFor="c-salary">Monthly Gross Salary</label>
                    <div className="input-prefix-wrap">
                      <span className="input-prefix">NPR</span>
                      <input id="c-salary" className="wfield__input input-with-prefix" type="number" placeholder="e.g. 25000" min="0" required
                        value={form.salary} onChange={(e) => set("salary", e.target.value)} />
                    </div>
                  </div>

                  <div className="wfield">
                    <label className="wfield__label" htmlFor="c-notice">Notice Already Given (Days)</label>
                    <input id="c-notice" className="wfield__input" type="number" placeholder="0" min="0" max="365"
                      value={form.noticeDays} onChange={(e) => set("noticeDays", e.target.value)} />
                    <div className="wfield__hint">Enter 0 if you were terminated without notice.</div>
                  </div>

                  <div className="wfield">
                    <label className="wfield__label">Worker Classification</label>
                    <div className="radio-grid">
                      {[
                        { value: "regular", label: "Regular" },
                        { value: "probation", label: "Probation" },
                        { value: "contract", label: "Contract" },
                      ].map((opt) => (
                        <label key={opt.value} className={`radio-card ${form.workerType === opt.value ? "radio-card--active" : ""}`}>
                          <input type="radio" name="workerType" value={opt.value} checked={form.workerType === opt.value}
                            onChange={(e) => set("workerType", e.target.value)} />
                          <span>{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="calc-card__footer">
                  <button type="submit" className="btn-primary calc-submit-btn-premium" id="calc-submit">
                    Calculate Entitlement
                    <span className="btn-primary__arrow">→</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Results Column */}
            <div className="calc-results-column">
              {result ? (
                <div className="calc-result-premium animate-in" id="calc-result">
                  {result.eligible ? (
                    <>
                      <div className="result-premium__header">
                        <div className="result-premium__icon">
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                          </svg>
                        </div>
                        <div className="result-premium__summary">
                          <span className="result-premium__label">Estimated Entitlement</span>
                          <h3 className="result-premium__total">NPR {result.total.toLocaleString()}</h3>
                        </div>
                      </div>

                      <div className="result-premium__breakdown">
                        <div className="result-row-premium">
                          <div className="result-row__info">
                            <span className="result-row__name">Notice Pay</span>
                            <span className="result-row__meta">{result.requiredNoticeDays} days required</span>
                          </div>
                          <span className="result-row__val">NPR {result.noticePay.toLocaleString()}</span>
                        </div>
                        <div className="result-row-premium">
                          <div className="result-row__info">
                            <span className="result-row__name">Retirement Benefit</span>
                            <span className="result-row__meta">{Math.floor(totalMonths / 12)} years service</span>
                          </div>
                          <span className="result-row__val">NPR {result.severancePay.toLocaleString()}</span>
                        </div>
                        <div className="result-row-premium result-row-premium--total">
                          <span className="result-row__name">Total Estimate</span>
                          <span className="result-row__val">NPR {result.total.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="result-premium__citations">
                        <div className="mini-citation-card">
                          <span className="mini-stamp">§12(2)</span>
                          <span className="mini-citation-text">30 days notice required for {">"}6m service.</span>
                        </div>
                        <div className="mini-citation-card">
                          <span className="mini-stamp">§63</span>
                          <span className="mini-citation-text">1 month salary per year as retirement benefit.</span>
                        </div>
                      </div>

                      <Link href="/complaint" className="btn-primary result-premium__cta" id="result-start-assistant">
                        Claim this amount
                        <span className="btn-primary__arrow">→</span>
                      </Link>
                    </>
                  ) : (
                    <div className="result-ineligible-premium">
                      <div className="result-ineligible__icon">⚠️</div>
                      <h3 className="result-ineligible__title">Minimum Service Not Met</h3>
                      <p className="result-ineligible__text">
                        Under the Labor Act, 2017, the right to 30 days' notice pay 
                        applies to employees with more than 6 months of continuous service. 
                        Your records show {totalMonths} months.
                      </p>
                      <Link href="/complaint" className="btn-ghost" style={{ width: "100%", justifyContent: "center" }} id="result-still-help">
                        Check other rights →
                      </Link>
                    </div>
                  )}
                </div>
              ) : (
                <div className="calc-placeholder">
                  <div className="calc-placeholder__icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="4" y="2" width="16" height="20" rx="2" />
                      <line x1="8" y1="6" x2="16" y2="6" />
                      <line x1="8" y1="10" x2="16" y2="10" />
                      <line x1="8" y1="14" x2="16" y2="14" />
                      <line x1="8" y1="18" x2="16" y2="18" />
                    </svg>
                  </div>
                  <p>Complete the form to see your estimated legal entitlement.</p>
                </div>
              )}
            </div>

          </div>

          {/* Explainer Section */}
          <div className="calc-explainer-premium">
            <div className="section-header--center">
              <span className="section-eyebrow">Methodology</span>
              <h2 className="section-title">How we calculate</h2>
              <p className="section-sub">Every calculation is grounded in the specific, retrievable sections of Nepal's statutes.</p>
            </div>
            
            <div className="explainer-grid-premium">
              <div className="explainer-card-premium">
                <div className="explainer-card__num">01</div>
                <h3 className="explainer-card__title">Notice Pay Basis</h3>
                <p className="explainer-card__text">We calculate the gap between the statutory notice period (30 days) and notice actually given, multiplied by your daily wage rate.</p>
              </div>
              <div className="explainer-card-premium">
                <div className="explainer-card__num">02</div>
                <h3 className="explainer-card__title">Retirement Benefit</h3>
                <p className="explainer-card__text">Per §63, employees completing 1 year of service are entitled to 1 month's salary for each year of service upon termination.</p>
              </div>
              <div className="explainer-card-premium">
                <div className="explainer-card__num">03</div>
                <h3 className="explainer-card__title">Daily Rate</h3>
                <p className="explainer-card__text">Calculated as your monthly gross salary divided by 30, as per the standard interpretation of the Labor Act.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
