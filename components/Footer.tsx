import Link from "next/link";
import { getI18n } from "@/lib/lang-server";

export default async function Footer() {
  const { t, data } = await getI18n();
  return (
    <footer className="footer">
      <div className="container footer-row">
        <div className="col">
          <b style={{ fontFamily: "var(--font-head)" }}>{t.meta.brand}</b>
          <span style={{ color: "var(--muted)" }}>{t.footer.about}</span>
        </div>
        <div className="links">
          {data.NAV.map((n) => (
            <Link key={n.href} href={n.href}>{n.label}</Link>
          ))}
        </div>
        <div className="col">
          <span>[+7 000 000-00-00]</span>
          <span style={{ color: "var(--muted)" }}>Telegram · WhatsApp · WeChat</span>
        </div>
      </div>
      <p className="demo-note">{t.footer.note}</p>
    </footer>
  );
}
