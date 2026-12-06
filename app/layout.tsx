import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/unbounded/index.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ковры оптом от фабрики в Китае — [НАЗВАНИЕ]",
  description: "Ковры оптом напрямую от производителя. Сертификаты ЕАС, доставка до склада в России.",
  robots: { index: false, follow: false }, // демо: не индексировать
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f7f5f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
