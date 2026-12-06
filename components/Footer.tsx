import Link from "next/link";
import { NAV } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="col">
          <b style={{ fontFamily: "var(--font-head)" }}>[НАЗВАНИЕ]</b>
          <span style={{ color: "var(--muted)" }}>Ковровая фабрика, [провинция], Китай</span>
        </div>
        <div className="links">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </div>
        <div className="col">
          <span>[+7 000 000-00-00]</span>
          <span style={{ color: "var(--muted)" }}>Telegram · WhatsApp · WeChat</span>
        </div>
      </div>
      <p className="demo-note">Демо-версия сайта. Данные в [квадратных скобках] и фото ковров — примеры.</p>
    </footer>
  );
}
