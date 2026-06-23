import Link from "next/link";
import { notFound } from "next/navigation";
import { getSurahInfo, getSurahAyahs, getAllSurahs } from "@/lib/db";

export async function generateStaticParams() {
  try {
    const surahs = getAllSurahs();
    return surahs.map((s) => ({ id: String(s.id) }));
  } catch {
    return [];
  }
}

export default function SurahPage({ params }: { params: { id: string } }) {
  const surahId = parseInt(params.id);
  if (isNaN(surahId) || surahId < 1 || surahId > 114) notFound();

  let surah: ReturnType<typeof getSurahInfo> | null = null;
  let ayahs: ReturnType<typeof getSurahAyahs> = [];
  try {
    surah = getSurahInfo(surahId);
    ayahs = getSurahAyahs(surahId);
  } catch {
    // no DB
  }

  if (!surah) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-gray-400">
        <p>Sure bulunamadı veya veritabanı yüklenemedi.</p>
        <Link href="/kuran" className="text-gold-700 mt-4 inline-block">← Sure listesi</Link>
      </div>
    );
  }

  const prevSurah = surahId > 1 ? surahId - 1 : null;
  const nextSurah = surahId < 114 ? surahId + 1 : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-8 basmala-border">
        <div className="text-sm text-gray-400 mb-2">Sure {surah.id}</div>
        <h1 className="arabic-text-lg text-gold-900 mb-2">{surah.name_ar}</h1>
        <h2 className="text-xl font-semibold text-ink">{surah.name_tr || surah.name_en}</h2>
        <p className="text-sm text-gray-500 mt-1">{surah.ayah_count} ayet</p>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mb-6">
        {prevSurah ? (
          <Link href={`/kuran/${prevSurah}`} className="nav-link no-underline">← Önceki Sure</Link>
        ) : <span />}
        <Link href="/kuran" className="nav-link no-underline">Sure Listesi</Link>
        {nextSurah ? (
          <Link href={`/kuran/${nextSurah}`} className="nav-link no-underline">Sonraki Sure →</Link>
        ) : <span />}
      </div>

      {/* Basmala (except Tawbah/9) */}
      {surahId !== 1 && surahId !== 9 && (
        <div className="text-center mb-6">
          <p className="arabic-text text-gold-800">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
        </div>
      )}

      {/* Ayahs */}
      <div className="space-y-3">
        {ayahs.map((ayah) => (
          <Link
            key={`${ayah.surah_id}-${ayah.ayah_no}`}
            href={`/kuran/${ayah.surah_id}/${ayah.ayah_no}`}
            className="verse-card no-underline text-inherit block"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <span className="verse-number">{ayah.ayah_no}</span>
              <p className="arabic-text text-ink flex-1" style={{margin: 0, fontSize: "1.5rem"}}>
                {ayah.text_uthmani}
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-400 mt-2">
              <span className="hover:text-gold-700 transition">Tefsirleri gör →</span>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom navigation */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-[#e8e0d0]">
        {prevSurah ? (
          <Link href={`/kuran/${prevSurah}`} className="nav-link no-underline">← Önceki Sure</Link>
        ) : <span />}
        <Link href="/kuran" className="nav-link no-underline">Sure Listesi</Link>
        {nextSurah ? (
          <Link href={`/kuran/${nextSurah}`} className="nav-link no-underline">Sonraki Sure →</Link>
        ) : <span />}
      </div>
    </div>
  );
}