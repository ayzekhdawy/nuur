import Link from "next/link";
import { getStats } from "@/lib/db";

export default function HomePage() {
  let stats: ReturnType<typeof getStats> | null = null;
  try {
    stats = getStats();
  } catch {
    // DB might not be present
  }

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="hero-bg py-20 px-4">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="arabic-text-lg text-gold-800 mb-4" style={{margin: 0}}>
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-ink mb-4" style={{fontFamily: "'Crimson Text', serif"}}>
            Nûr
          </h1>
          <p className="text-lg text-gray-600 mb-2 max-w-2xl mx-auto" style={{fontFamily: "'Crimson Text', serif"}}>
            Kuran-ı Kerim, hadis-i şerif ve tefsir külliyatını
            modern, erişilebilir ve derinlemesine incelemek için tasarlandı.
          </p>
          <p className="text-sm text-gray-500 mb-8 max-w-xl mx-auto">
            114 sure, 6236 ayet, 40 binin üzerinde hadis ve 80'den fazla tefsir kaynağı — hepsi tek yerde.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link href="/kuran" className="px-6 py-3 bg-gold-600 text-white rounded-full font-medium hover:bg-gold-700 transition no-underline">
              Kur'an'ı Keşfet
            </Link>
            <Link href="/hadis" className="px-6 py-3 bg-emerald-700 text-white rounded-full font-medium hover:bg-emerald-800 transition no-underline">
              Hadisler
            </Link>
            <Link href="/arama" className="px-6 py-3 border border-gold-400 text-gold-800 rounded-full font-medium hover:bg-gold-50 transition no-underline">
              Ara
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      {stats && (
        <section className="py-12 px-4 bg-white">
          <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-gold-700">{stats.surahs}</div>
              <div className="text-sm text-gray-500 mt-1">Sure</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-gold-700">{stats.ayahs.toLocaleString()}</div>
              <div className="text-sm text-gray-500 mt-1">Ayet</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-700">{stats.hadiths.toLocaleString()}</div>
              <div className="text-sm text-gray-500 mt-1">Hadis</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-700">{(stats.tafsirEntries / 1000).toFixed(0)}K+</div>
              <div className="text-sm text-gray-500 mt-1">Tefsir Girişi</div>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-12" style={{fontFamily: "'Crimson Text', serif"}}>
            Neler yapabilirsin?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/kuran" className="no-underline text-inherit">
              <div className="verse-card text-center">
                <div className="text-4xl mb-4">📖</div>
                <h3 className="text-lg font-semibold mb-2">Kur'an Oku</h3>
                <p className="text-sm text-gray-500">
                  114 surenin tamamını Osmani metinle oku. Ayet ayet gez, sureleri keşfet.
                </p>
              </div>
            </Link>
            <Link href="/tefsir" className="no-underline text-inherit">
              <div className="verse-card text-center">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-lg font-semibold mb-2">Tefsir İncele</h3>
                <p className="text-sm text-gray-500">
                  80+ klasik ve modern tefsir kaynağından ayetlerin yorumlarını karşılaştır.
                </p>
              </div>
            </Link>
            <Link href="/hadis" className="no-underline text-inherit">
              <div className="verse-card text-center">
                <div className="text-4xl mb-4">🕌</div>
                <h3 className="text-lg font-semibold mb-2">Hadis Araştır</h3>
                <p className="text-sm text-gray-500">
                  Kutub-i Tis'a dahil 9 hadis külliyatında arama yap, oku, incele.
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 px-4 bg-gradient-to-b from-transparent to-gold-50/30">
        <div className="max-w-2xl mx-auto text-center">
          <p className="arabic-text text-gold-900 mb-6">
            وَنُنَزِّلُ مِنَ ٱلْقُرْءَانِ مَا هُوَ شِفَآءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ
          </p>
          <p className="text-sm text-gray-500 italic">
            "Biz Kur'an'da, müminler için şifa ve rahmet olan şeyleri indiririz." (İsra 17:82)
          </p>
        </div>
      </section>
    </div>
  );
}