// db.ts — Veri katmanı
// Önce local SQLite dener, yoksa MCP server'a HTTP ile gider

import type { Surah, Ayah, TafsirEntry, HadithBook, Hadith } from "./types";

const MCP_SERVER_URL = process.env.MCP_SERVER_URL || "";
let dbInstance: any = null;

function getDb() {
  if (dbInstance) return dbInstance;
  try {
    const Database = require("better-sqlite3");
    const path = require("path");
    const dbPath = path.join(process.cwd(), "data", "quran_data.db");
    dbInstance = new Database(dbPath, { readonly: true });
    dbInstance.pragma("journal_mode = WAL");
    return dbInstance;
  } catch {
    return null;
  }
}

function hasLocalDb(): boolean {
  return getDb() !== null;
}

// --- Surahs ---
export function getAllSurahs(): Surah[] {
  const db = getDb();
  if (!db) return [];
  return db.prepare("SELECT id, name_ar, name_tr, name_en, type, ayah_count FROM surahs ORDER BY id").all() as Surah[];
}

export function getSurahInfo(surahId: number): Surah | null {
  const db = getDb();
  if (!db) return null;
  return db.prepare("SELECT id, name_ar, name_tr, name_en, type, ayah_count FROM surahs WHERE id = ?").get(surahId) as Surah | null;
}

// --- Ayahs ---
export function getAyah(surahId: number, ayahNo: number): Ayah | null {
  const db = getDb();
  if (!db) return null;
  return db.prepare("SELECT surah_id, ayah_no, text_uthmani, text_normalized, surah_name_ar FROM ayahs WHERE surah_id = ? AND ayah_no = ?").get(surahId, ayahNo) as Ayah | null;
}

export function getAyahRange(surahId: number, start: number, end: number): Ayah[] {
  const db = getDb();
  if (!db) return [];
  return db.prepare("SELECT surah_id, ayah_no, text_uthmani, text_normalized, surah_name_ar FROM ayahs WHERE surah_id = ? AND ayah_no >= ? AND ayah_no <= ? ORDER BY ayah_no").all(surahId, start, end) as Ayah[];
}

export function getSurahAyahs(surahId: number): Ayah[] {
  const db = getDb();
  if (!db) return [];
  return db.prepare("SELECT surah_id, ayah_no, text_uthmani, text_normalized, surah_name_ar FROM ayahs WHERE surah_id = ? ORDER BY ayah_no").all(surahId) as Ayah[];
}

export function searchQuran(query: string, mode: "normalized" | "uthmani" = "normalized", limit = 50): Ayah[] {
  const db = getDb();
  if (!db) return [];
  const column = mode === "uthmani" ? "text_uthmani" : "text_normalized";
  return db.prepare(`SELECT surah_id, ayah_no, text_uthmani, text_normalized, surah_name_ar FROM ayahs WHERE ${column} LIKE ? LIMIT ?`).all(`%${query}%`, limit) as Ayah[];
}

// --- Tafsir ---
export function getTafsirForAyah(surahId: number, ayahNo: number, sourceBook?: string, limit = 20): TafsirEntry[] {
  const db = getDb();
  if (!db) return [];
  if (sourceBook) {
    return db.prepare("SELECT id, surah_id, ayah_no, source_book, text, match_status, confidence, surah_name_ar FROM tafsir_entries WHERE surah_id = ? AND ayah_no = ? AND source_book = ? AND match_status IN ('matched', 'fuzzy') ORDER BY confidence DESC LIMIT ?").all(surahId, ayahNo, sourceBook, limit) as TafsirEntry[];
  }
  return db.prepare("SELECT id, surah_id, ayah_no, source_book, text, match_status, confidence, surah_name_ar FROM tafsir_entries WHERE surah_id = ? AND ayah_no = ? AND match_status IN ('matched', 'fuzzy') ORDER BY confidence DESC LIMIT ?").all(surahId, ayahNo, limit) as TafsirEntry[];
}

export function getTafsirBooks(): { source_book: string; total: number; matched: number }[] {
  const db = getDb();
  if (!db) return [];
  return db.prepare("SELECT source_book, COUNT(*) as total, SUM(CASE WHEN match_status = 'matched' THEN 1 ELSE 0 END) as matched FROM tafsir_entries GROUP BY source_book ORDER BY total DESC").all() as { source_book: string; total: number; matched: number }[];
}

export function searchTafsir(query: string, sourceBook?: string, limit = 50): TafsirEntry[] {
  const db = getDb();
  if (!db) return [];
  if (sourceBook) {
    return db.prepare("SELECT id, surah_id, ayah_no, source_book, text, match_status, confidence, surah_name_ar FROM tafsir_entries WHERE text LIKE ? AND source_book = ? AND match_status IN ('matched', 'fuzzy') LIMIT ?").all(`%${query}%`, sourceBook, limit) as TafsirEntry[];
  }
  return db.prepare("SELECT id, surah_id, ayah_no, source_book, text, match_status, confidence, surah_name_ar FROM tafsir_entries WHERE text LIKE ? AND match_status IN ('matched', 'fuzzy') LIMIT ?").all(`%${query}%`, limit) as TafsirEntry[];
}

// --- Hadith ---
export function getHadithBooks(): HadithBook[] {
  const db = getDb();
  if (!db) return [];
  return db.prepare("SELECT id, slug, name_ar, name_en FROM hadith_books ORDER BY id").all() as HadithBook[];
}

export function getHadith(bookId: number, number: number): Hadith | null {
  const db = getDb();
  if (!db) return null;
  return db.prepare("SELECT * FROM hadiths WHERE book_id = ? AND number = ?").get(bookId, number) as Hadith | null;
}

export function getHadithByBook(bookId: number, limit = 50, offset = 0): Hadith[] {
  const db = getDb();
  if (!db) return [];
  return db.prepare("SELECT * FROM hadiths WHERE book_id = ? ORDER BY number LIMIT ? OFFSET ?").all(bookId, limit, offset) as Hadith[];
}

export function searchHadith(query: string, lang: "ar" | "en" = "ar", bookId?: number, limit = 50): Hadith[] {
  const db = getDb();
  if (!db) return [];
  const column = lang === "ar" ? "text_ar" : "text_en";
  if (bookId) {
    return db.prepare(`SELECT * FROM hadiths WHERE ${column} LIKE ? AND book_id = ? LIMIT ?`).all(`%${query}%`, bookId, limit) as Hadith[];
  }
  return db.prepare(`SELECT * FROM hadiths WHERE ${column} LIKE ? LIMIT ?`).all(`%${query}%`, limit) as Hadith[];
}

// --- Stats ---
export function getStats() {
  const db = getDb();
  if (!db) return null;
  try {
    const surahs = (db.prepare("SELECT COUNT(*) as c FROM surahs").get() as { c: number }).c;
    const ayahs = (db.prepare("SELECT COUNT(*) as c FROM ayahs").get() as { c: number }).c;
    const hadithBooks = (db.prepare("SELECT COUNT(*) as c FROM hadith_books").get() as { c: number }).c;
    const hadiths = (db.prepare("SELECT COUNT(*) as c FROM hadiths").get() as { c: number }).c;
    const tafsirEntries = (db.prepare("SELECT COUNT(*) as c FROM tafsir_entries").get() as { c: number }).c;
    const tafsirMatched = (db.prepare("SELECT COUNT(*) as c FROM tafsir_entries WHERE match_status IN ('matched','fuzzy')").get() as { c: number }).c;
    return { surahs, ayahs, hadithBooks, hadiths, tafsirEntries, tafsirMatched };
  } catch {
    return null;
  }
}