"use client";
import { useState } from "react";
import Link from "next/link";

interface SearchResult {
  surah_id: number;
  ayah_no: number;
  text_uthmani: string;
  surah_name_ar?: string;
}

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"normalized" | "uthmani">("normalized");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}&mode=${mode}`);
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setResults([]);
    }
    setLoading(false);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-ink mb-2" style={{fontFamily: "'Crimson Text', serif"}}>
          Arama
        </h1>
        <p className="text-gray-500 text-sm">Kur'an ayetlerinde arapça metin ile ara</p>
      </div>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative mb-3">
          <input
            type="text"
            placeholder="Arapça metin ara... örnek: الحمد لله"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            autoFocus
          />
          <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 text-sm bg-gold-600 text-white rounded-full hover:bg-gold-700 transition">
            Ara
          </button>
        </div>
        <div className="flex gap-4 text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={mode === "normalized"}
              onChange={() => setMode("normalized")}
            />
            <span className="text-gray-500">Normalize (harekesiz arama)</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              checked={mode === "uthmani"}
              onChange={() => setMode("uthmani")}
            />
            <span className="text-gray-500">Osmani (tam metin)</span>
          </label>
        </div>
      </form>

      {loading && (
        <div className="text-center py-12">
          <div className="spinner mx-auto" />
        </div>
      )}

      {searched && !loading && (
        <div>
          <p className="text-sm text-gray-500 mb-4">{results.length} sonuç bulundu</p>
          <div className="space-y-3">
            {results.map((r, i) => (
              <Link
                key={i}
                href={`/kuran/${r.surah_id}/${r.ayah_no}`}
                className="verse-card no-underline text-inherit block"
              >
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                  <span className="verse-number" style={{width: "24px", height: "24px"}}>{r.ayah_no}</span>
                  <span>{r.surah_name_ar || `Sure ${r.surah_id}`}</span>
                </div>
                <p className="arabic-text text-ink" style={{fontSize: "1.3rem", margin: 0}}>
                  {r.text_uthmani}
                </p>
              </Link>
            ))}
          </div>
          {results.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p>Sonuç bulunamadı.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}