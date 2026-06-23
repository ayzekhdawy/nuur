# Nuur — Kur'an, Hadis & Tefsir Platformu

Nûr (Arapça: نور, "ışık"), Kuran-ı Kerim, hadis-i şerif ve tefsir külliyatını modern, erişilebilir ve derinlemesine incelemek için tasarlanmış açık kaynak bir web platformudur.

## Özellikler

- **Kur'an-ı Kerim** — 114 sure, 6236 ayet, Osmani metin
- **Hadis Külliyatı** — 9 kitap (Kutub-i Tis'a), 40.943 hadis
- **Tefsir Külliyatı** — 80+ tefsir kaynağı, 218.530+ giriş
- **Arapça Arama** — Normalize (harekesiz) ve Osmani mod
- **MCP Entegrasyonu** — Aynı veritabanı AI ajanları için erişilebilir
- **Responsive** — Mobil ve masaüstü uyumlu
- **Hızlı** — Next.js App Router, server-side rendering

## Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Veritabanını hazırla
# quran_data.db dosyasını ./data/ klasörüne koy
node scripts/copy-db.js

# Geliştirme sunucusu
npm run dev

# Production build
npm run build && npm start
```

## Veritabanı

SQLite veritabanı (`quran_data.db`) şu tabloları içerir:

- `surahs` — 114 sure (id, name_ar, name_tr, name_en, type, ayah_count)
- `ayahs` — 6236 ayet (surah_id, ayah_no, text_uthmani, text_normalized)
- `hadith_books` — 9 hadis kitabı
- `hadiths` — 40.943 hadis
- `tafsir_entries` — 218.530 tefsir girişi (80+ kaynak)

## MCP Entegrasyonu

Bu platformun veritabanı, aynı zamanda bir MCP (Model Context Protocol) server olarak hizmet verir. AI ajanları (Claude, GPT vb.) Kuran, hadis ve tefsir verisine doğrudan erişebilir.

## Deployment

Vercel'e deploy için:

1. Repo'yu GitHub'a pushla
2. Vercel'de import et
3. `data/quran_data.db` dosyasını Vercel'e yükle ( büyük dosya için Vercel Blob veya external storage kullan)

## Teknoloji

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- better-sqlite3
- Amiri Quran (Arabic font)

## Lisans

Açık kaynak. İslam ilmi amme hizmetidir.