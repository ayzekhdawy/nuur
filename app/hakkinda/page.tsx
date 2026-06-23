import Link from "next/link";

export const metadata = {
  title: "Hakkında — Nûr",
  description: "Nûr platformu hakkında bilgi.",
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-fade-in">
      <h1 className="text-3xl font-bold text-ink mb-6" style={{fontFamily: "'Crimson Text', serif"}}>
        Hakkında
      </h1>

      <div className="prose prose-lg max-w-none">
        <p className="text-lg text-gray-600 mb-6" style={{fontFamily: "'Crimson Text', serif"}}>
          Nûr, Kuran-ı Kerim'i, hadis-i şerifleri ve klasik İslam tefsir külliyatını
          modern bir okuma deneyimiyle sunmak için tasarlanmış açık bir platformdur.
        </p>

        <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Neden Nûr?</h2>
        <p className="text-gray-600 mb-4">
          İslam'ın temel metinlerine erişim zor değildir — ama bu metinleri
          derinlemesine incelemek, ayetleri tefsirlerle birlikte okumak, hadisleri
          kaynaklarıyla karşılaştırmak çoğu zaman birden fazla kitap ve kaynak gerektirir.
          Nûr bunu tek bir yerde toplar.
        </p>

        <div className="verse-card mt-6 mb-6">
          <h3 className="font-semibold text-ink mb-2">📊 Rakamlarla</h3>
          <ul className="text-gray-600 space-y-1 text-sm">
            <li>114 sure, 6236 ayet — Kur'an-ı Kerim'in tamamı</li>
            <li>9 hadis kitabı, 40 binin üzerinde hadis</li>
            <li>80'den fazla tefsir kaynağı, 218 binden fazla tefsir girişi</li>
            <li>Arapça normalize arama — harekeleri önemsemeden ara</li>
          </ul>
        </div>

        <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Veri Kaynakları</h2>
        <p className="text-gray-600 mb-2">
          Tüm veri açık kaynak İslam veri tabanlarından derlenmiştir.
          Kur'an metni Osmani imla ile, hadisler Kutub-i Tis'a koleksiyonundan,
          tefsirler ise klasik ve modern dönem 80+ müfessirin esirlerinden alınmıştır.
        </p>

        <h2 className="text-xl font-semibold text-ink mt-8 mb-4">Teknoloji</h2>
        <p className="text-gray-600 mb-2">
          Nûr, Next.js ile oluşturulmuş, MCP (Model Context Protocol) entegre bir platformdur.
          Aynı veritabanı, yapay zeka ajanları için de erişilebilirdir —
          böylece AI destekli Kuran/hadis/tefsir sorgulaması mümkündür.
        </p>

        <div className="mt-8 text-center">
          <Link href="/kuran" className="px-6 py-3 bg-gold-600 text-white rounded-full font-medium hover:bg-gold-700 transition no-underline inline-block">
            Kur'an'ı Keşfetmeye Başla →
          </Link>
        </div>
      </div>
    </div>
  );
}