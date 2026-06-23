import Link from "next/link";
import { notFound } from "next/navigation";
import { getSurahInfo, getAyah, getTafsirForAyah } from "@/lib/db";

export default function AyahPage({
  params,
}: {
  params: { id: string; ayah: string };
}) {
  const surahId = parseInt(params.id);
  const ayahNo = parseInt(params.ayah);
  if (isNaN(surahId) || isNaN(ayahNo)) notFound();

  let surah: ReturnType<typeof getSurahInfo> | null = null;
  let ayah: ReturnType<typeof getAyah> | null = null;
  let tafsirs: ReturnType<typeof getTafsirForAyah> = [];

  try {
    surah = getSurahInfo(surahId);
    ayah = getAyah(surahId, ayahNo);
    tafsirs = getTafsirForAyah(surahId, ayahNo, undefined, 30);
  } catch {
    // no DB
  }

  if (!surah || !ayah) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center text-gray-400">
        <p>Ayet bulunamadı.</p>
        <Link href="/kuran" className="text-gold-700 mt-4 inline-block">← Kur'an</Link>
      </div>
    );
  }

  const prevAyah = ayahNo > 1 ? ayahNo - 1 : null;
  const nextAyah = ayahNo < surah.ayah_count ? ayahNo + 1 : null;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/kuran" className="hover:text-gold-700 no-underline">Kur'an</Link>
        <span>/</span>
        <Link href={`/kuran/${surahId}`} className="hover:text-gold-700 no-underline">
          {surah.name_tr || surah.name_en}
        </Link>
        <span>/</span>
        <span className="text-gray-600">Ayet {ayahNo}</span>
      </div>

      {/* Ayah */}
      <div className="verse-card mb-6">
        <div className="text-center mb-4">
          <span className="verse-number">{ayahNo}</span>
        </div>
        <p className="arabic-text-lg text-ink text-center mb-6" style={{margin: 0}}>
          {ayah.text_uthmani}
        </p>
        <div className="text-center text-sm text-gray-400">
          {surah.name_ar} · {surah.name_tr || surah.name_en} · Ayet {ayahNo}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mb-8">
        {prevAyah ? (
          <Link href={`/kuran/${surahId}/${prevAyah}`} className="nav-link no-underline">
            ← Ayet {prevAyah}
          </Link>
        ) : <span />}
        {nextAyah ? (
          <Link href={`/kuran/${surahId}/${nextAyah}`} className="nav-link no-underline">
            Ayet {nextAyah} →
          </Link>
        ) : <span />}
      </div>

      {/* Tafsir */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-ink mb-4 flex items-center gap-2">
          <span>📚</span> Tefsirler
          <span className="text-sm font-normal text-gray-400">({tafsirs.length})</span>
        </h2>

        {tafsirs.length === 0 ? (
          <div className="text-center py-8 text-gray-400 bg-white rounded-lg border border-[#e8e0d0]">
            <p>Bu ayet için tefsir bulunamadı.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tafsirs.map((t) => (
              <div key={t.id} className="tafsir-entry">
                <div className="tafsir-source">
                  {t.source_book.replace(/^\* تفسیر\s*/, "").replace(/\s*\/.*/, "")}
                  {t.match_status === "fuzzy" && (
                    <span className="ml-2 text-xs text-gray-400">(yakın eşleşme)</span>
                  )}
                </div>
                <div className="tafsir-text">
                  {t.text}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}