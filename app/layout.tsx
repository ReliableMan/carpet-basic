import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/unbounded/index.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import LangProvider from "@/components/LangProvider";
import { HTML_LANG } from "@/lib/i18n";
import { getI18n, getLang } from "@/lib/lang-server";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getI18n();
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: false }, // демо: не индексировать
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f5f1" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={HTML_LANG[lang]}>
      <body>
        <LangProvider lang={lang}>
          <Header />
          <main>{children}</main>
          <Footer />
          <Motion />
        </LangProvider>
      </body>
    </html>
  );
}
