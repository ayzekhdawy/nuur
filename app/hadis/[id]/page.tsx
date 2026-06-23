"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Hadith {
  id: number;
  book_id: number;
  number: number;
  chapter_id?: number;
  text_ar?: string;
  text_en?: string;
  graded?: string;
}

interface Book {
  id: number;
  name_ar: string;
  name_en: string;
  slug: string;
}

export default function HadithBookPage({ params }: { params: { id: string } }) {
  const bookId = parseInt(params.id);
  const router = useRouter();
  const [book, setBook] = useState<Book | null>(null);
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch(`/api/hadith/book/${bookId}?offset=${offset}&limit=50`);
        const data = await res.json();
        setBook(data.book);
        if (offset === 0) {
          setHadiths(data.hadiths || []);
        } else {
          setHadiths(prev => [...prev, ...(data.hadiths || [])]);
        }
        setHasMore((data.hadiths || []).length === 50);
        setLoading(false);
      } catch {
        setLoading(false);
      }
    }
    loadData();
  }, [bookId, offset]);

  const filtered = search
    ? hadiths.filter(h =>
        (h.text_ar || "").includes(search) ||
        (h.text_en || "").toLowerCase().includes(search.toLowerCase())
      )
    : hadiths;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link href="/hadis" className="hover:text-emerald-700 no-underline">Hadisler</Link>
        <span>/</span>
        <span className="text-gray-600">{book?.name_en || `Kitap ${bookId}`}</span>
      </div>

      <div className="text-center mb-8 basmala-border">
        <h1 className="arabic-text-lg text-emerald-700 mb-2">{book?.name_ar}</h1>
        <h2 className="text-xl font-semibold text-ink">{book?.name_en}</h2>
      </div>

      <div className="mb-6 relative">
        <input
          type="text"
          placeholder="Hadislerde ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="spinner mx-auto" />
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {filtered.map((h) => (
              <div key={h.id} className="hadith-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="verse-number">{h.number}</span>
                  {h.graded && (
                    <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full">
                      {h.graded}
                    </span>
                  )}
                </div>
                {h.text_ar && (
                  <p className="arabic-text text-ink mb-3" style={{fontSize: "1.3rem", margin: 0}}>
                    {h.text_ar}
                  </p>
                )}
                {h.text_en && (
                  <p className="text-sm text-gray-600 mt-2">{h.text_en}</p>
                )}
              </div>
            ))}
          </div>

          {!search && hasMore && (
            <div className="text-center mt-6">
              <button
                onClick={() => setOffset(o => o + 50)}
                className="px-6 py-2 border border-emerald-600 text-emerald-700 rounded-full hover:bg-emerald-50 transition"
              >
                Daha fazla yükle
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}