"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "./LangProvider";
import LangSwitch from "./LangSwitch";

export default function Header() {
  const { t, data } = useI18n();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="header">
      <div className="container header-row">
        <Link href="/" className="logo" aria-label={t.header.home}>
          <span className="logo-mark" aria-hidden="true">织</span>
          <span className="logo-name">
            {t.meta.brand}
            <span className="logo-sub">{t.header.sub}</span>
          </span>
        </Link>
        <nav className="nav" aria-label={t.header.mainMenu}>
          {data.NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              style={isActive(n.href) ? { color: "var(--red)" } : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <LangSwitch />
          <Link href="/contacts#form" className="btn btn-dark cta">
            {t.header.cta}
          </Link>
          <button
            type="button"
            className="burger"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191817" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label={t.header.menu}>
          {data.NAV.map((n) => (
            <Link key={n.href} href={n.href} className="item" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contacts#form" className="btn btn-red" onClick={() => setOpen(false)}>
            {t.header.ctaFull}
          </Link>
          <span className="contacts">{t.header.contacts}</span>
        </nav>
      )}
    </header>
  );
}
