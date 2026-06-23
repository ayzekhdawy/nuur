import Link from "next/link";
import { getAllSurahs } from "@/lib/db";

export const metadata = {
  title: "Kur'an — Nûr",
  description: "114 surenin tamamı. Osmani metin ile Kur'an-ı Kerim oku.",
};

export default function QuranListPage() {
  let surahs: ReturnType<typeof getAllSurahs> = [];
  try {
    surahs = getAllSurahs();
  } catch {
    // no DB
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-ink mb-2" style={{fontFamily: "'Crimson Text', serif"}}>
          Kur'an-ı Kerim
        </h1>
        <p className="text-gray-500 text-sm">114 sure · 6236 ayet</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {surahs.map((surah) => (
          <Link
            key={surah.id}
            href={`/kuran/${surah.id}`}
            className="surah-card flex items-center gap-4 no-underline"
          >
            <span className="surah-number">{surah.id}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-semibold text-ink truncate">
                  {surah.name_tr || surah.name_en}
                </span>
                <span className="arabic-text text-lg text-gold-800" style={{fontSize: "1.25rem"}}>
                  {surah.name_ar}
                </span>
              </div>
              <div className="text-xs text-gray-400 mt-0.5">
                {surah.ayah_count} ayet
              </div>
            </div>
          </Link>
        ))}
      </div>

      {surahs.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p>Veritabanı bulunamadı. Veritabanını ./data/ klasörüne yerleştirin.</p>
        </div>
      )}
    </div>
  );
}