import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nûr — Kuran, Hadis ve Tefsir",
  description: "Kuran-ı Kerim, hadis-i şerif ve tefsir külliyatına erişim. 6236 ayet, 40 bin+ hadis, 80+ tefsir kaynağı.",
  keywords: ["kuran", "kur'an", "hadis", "tefsir", "islam", "ayet", "sünnet"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-[#e8e0d0]">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 no-underline">
              <span className="text-2xl font-bold text-gold-700" style={{fontFamily: "'Amiri Quran', serif"}}>نور</span>
              <span className="text-lg font-semibold text-ink">Nûr</span>
            </Link>
            <div className="flex items-center gap-1">
              <Link href="/kuran" className="nav-link no-underline">Kur'an</Link>
              <Link href="/hadis" className="nav-link no-underline">Hadis</Link>
              <Link href="/tefsir" className="nav-link no-underline">Tefsir</Link>
              <Link href="/arama" className="nav-link no-underline">Arama</Link>
              <Link href="/hakkinda" className="nav-link no-underline">Hakkında</Link>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="border-t border-[#e8e0d0] bg-white mt-16">
          <div className="max-w-6xl mx-auto px-4 py-8 text-center">
            <p className="text-sm text-gray-500">
              Nûr — Kuran, Hadis ve Tefsir platformu. Açık kaynak verilerle hazırlanmıştır.
            </p>
            <p className="text-xs text-gray-400 mt-2">
              6236 ayet · 40.943 hadis · 218.530 tefsir girişi
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}