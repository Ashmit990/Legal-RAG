import Link from "next/link";

const links = [
  { label: "Browse your rights",            href: "/rights",     id: "ql-rights"     },
  { label: "Calculate your notice pay",     href: "/calculator", id: "ql-calculator" },
  { label: "How this works & your privacy", href: "/about",      id: "ql-about"      },
];

export default function QuickLinks() {
  return (
    <nav aria-label="Quick links">
      <ul className="ql-list">
        {links.map((link, i) => (
          <li key={link.href} className="ql-item">
            {i > 0 && <span className="ql-divider" aria-hidden="true" />}
            <Link href={link.href} className="ql-link" id={link.id}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
