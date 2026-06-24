"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  return (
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
          <Link href="/rights" className={`nav-link${isActive("/rights") ? " nav-link--active" : ""}`}>Rights Library</Link>
          <Link href="/calculator" className={`nav-link${isActive("/calculator") ? " nav-link--active" : ""}`}>Notice Calculator</Link>
          <Link href="/about" className={`nav-link${isActive("/about") ? " nav-link--active" : ""}`}>Privacy &amp; About</Link>
          <Link href="/complaint" className="nav-cta">Start Assistant →</Link>
        </nav>
      </div>
    </header>
  );
}
