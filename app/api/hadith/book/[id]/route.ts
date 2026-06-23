import { NextResponse } from "next/server";
import { getHadithBooks, getHadithByBook, searchHadith } from "@/lib/db";

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  const bookId = parseInt(params.id);
  const { searchParams } = new URL(request.url);
  const offset = parseInt(searchParams.get("offset") || "0");
  const limit = parseInt(searchParams.get("limit") || "50");
  const q = searchParams.get("q");

  try {
    const books = getHadithBooks();
    const book = books.find(b => b.id === bookId);
    if (!book) return NextResponse.json({ error: "Book not found" }, { status: 404 });

    let hadiths;
    if (q) {
      hadiths = searchHadith(q, "ar", bookId, limit);
    } else {
      hadiths = getHadithByBook(bookId, limit, offset);
    }

    return NextResponse.json({ book, hadiths });
  } catch {
    return NextResponse.json({ book: null, hadiths: [], error: "DB not available" });
  }
}