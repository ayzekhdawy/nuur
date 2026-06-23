import Link from "next/link";
import { getHadithBooks } from "@/lib/db";

export const metadata = {
  title: "Hadis — Nûr",
  description: "Kutub-i Tis'a ve diğer hadis külliyatları. 40 bin+ hadis.",
};

export default function HadisPage() {
  let books: ReturnType<typeof getHadithBooks> = [];
  try {
    books = getHadithBooks();
  } catch {
    // no DB
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-ink mb-2" style={{fontFamily: "'Crimson Text', serif"}}>
          Hadis Külliyatı
        </h1>
        <p className="text-gray-500 text-sm">9 kitap · 40.943 hadis</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/hadis/${book.id}`}
            className="surah-card no-underline text-inherit"
          >
            <div className="flex items-center gap-4">
              <span className="surah-number">{book.id}</span>
              <div className="flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-semibold text-ink">{book.name_en}</span>
                  <span className="arabic-text text-lg text-emerald-700" style={{fontSize: "1.15rem"}}>
                    {book.name_ar}
                  </span>
                </div>
                <div className="text-xs text-gray-400 mt-0.5">{book.slug}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {books.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p>Veritabanı bulunamadı.</p>
        </div>
      )}
    </div>
  );
}