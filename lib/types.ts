export interface Surah {
  id: number;
  name_ar: string;
  name_tr: string;
  name_en: string;
  type: string | null;
  ayah_count: number;
}

export interface Ayah {
  surah_id: number;
  ayah_no: number;
  text_uthmani: string;
  text_normalized?: string;
  surah_name_ar?: string;
}

export interface TafsirEntry {
  id: number;
  surah_id: number;
  ayah_no: number;
  source_book: string;
  text: string;
  match_status: string;
  confidence: number;
  surah_name_ar?: string;
}

export interface HadithBook {
  id: number;
  slug: string;
  name_ar: string;
  name_en: string;
}

export interface Hadith {
  id: number;
  book_id: number;
  number: number;
  chapter_id?: number;
  text_ar?: string;
  text_en?: string;
  graded?: string;
}