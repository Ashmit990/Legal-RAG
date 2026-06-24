import Link from "next/link";

export default function Footer() {
  return (
    <footer className="lp-footer">
      <div className="section-container">
        <div className="lp-footer__grid">
          {/* Column 1: Brand */}
          <div className="lp-footer__col lp-footer__col--brand">
            <div className="logo logo--footer">
              <span className="logo__icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
                  <path d="M18 8h4a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4" />
                  <circle cx="8" cy="12" r="2" />
                  <path d="M12 12h.01" /><path d="M4 12h.01" />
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

          {/* Column 2: Links */}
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

          {/* Column 3: Legal */}
          <div className="lp-footer__col lp-footer__col--notice">
            <h4 className="lp-footer__title">Legal Notice</h4>
            <p className="lp-footer__disclaimer">
              This assistant provides information based on public Nepal statutes (Labor Act, 2017 &amp; Tenancy Act, 2068). It does not constitute legal representation or binding legal advice.
            </p>
          </div>
        </div>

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
  );
}
