import { getTafsirBooks } from "@/lib/db";

export const metadata = {
  title: "Tefsir — Nûr",
  description: "80+ tefsir kaynağı. Ayetlerin yorumlarını incele ve karşılaştır.",
};

export default function TefsirPage() {
  let books: ReturnType<typeof getTafsirBooks> = [];
  try {
    books = getTafsirBooks();
  } catch {
    // no DB
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-ink mb-2" style={{fontFamily: "'Crimson Text', serif"}}>
          Tefsir Külliyatı
        </h1>
        <p className="text-gray-500 text-sm">
          {books.length} tefsir kaynağı · {(books.reduce((a, b) => a + b.total, 0)).toLocaleString()} giriş
        </p>
      </div>

      <div className="space-y-2">
        {books.map((book, i) => {
          const cleanName = book.source_book.replace(/^\* تفسیر\s*/, "").replace(/\s*\/.*/, "");
          const author = book.source_book.replace(/^[^/]*\/\s*/, "");
          const pct = book.total > 0 ? Math.round((book.matched / book.total) * 100) : 0;

          return (
            <div key={i} className="verse-card" style={{padding: "1rem 1.5rem"}}>
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-ink truncate">{cleanName}</div>
                  <div className="text-xs text-gray-400 truncate mt-0.5">{author}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-medium text-gold-700">
                    {book.total.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-400">%{pct} eşleşme</div>
                </div>
              </div>
              <div className="mt-2 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold-400 rounded-full"
                  style={{width: `${pct}%`}}
                />
              </div>
            </div>
          );
        })}
      </div>

      {books.length === 0 && (
        <div className="text-center py-20 text-gray-400">
          <p>Veritabanı bulunamadı.</p>
        </div>
      )}
    </div>
  );
}