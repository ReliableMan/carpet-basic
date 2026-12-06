"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/data";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="header">
      <div className="container header-row">
        <Link href="/" className="logo" aria-label="На главную">
          <span className="logo-mark" aria-hidden="true">织</span>
          <span className="logo-name">
            [НАЗВАНИЕ]
            <span className="logo-sub">ковровая фабрика · Китай</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Основное меню">
          {NAV.map((n) => (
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
        <Link href="/contacts#form" className="btn btn-dark cta">
          Оптовый прайс
        </Link>
        <button
          type="button"
          className="burger"
          aria-label={open ? "Закрыть меню" : "Открыть меню"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#191817" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <nav className="mobile-menu" aria-label="Меню">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="item" onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
          <Link href="/contacts#form" className="btn btn-red" onClick={() => setOpen(false)}>
            Получить оптовый прайс
          </Link>
          <span className="contacts">[+7 000 000-00-00] · Telegram · WhatsApp · WeChat</span>
        </nav>
      )}
    </header>
  );
}
