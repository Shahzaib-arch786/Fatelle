import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import { novels } from "@/data/novels";

export default function EnglishPage() {
  const books = novels.filter((book) => book.language === "English");
  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="font-display text-4xl font-bold">English books</h1>
        <p className="mt-2">From much-loved classics to newer favourites.</p>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">{books.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </section>
    </main>
  );
}
