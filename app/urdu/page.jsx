import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import { novels } from "@/data/novels";

export default function UrduPage() {
  const books = novels.filter((book) => book.language === "Urdu");
  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <h1 className="font-display text-4xl font-bold">Urdu novels</h1><p lang="ur" dir="rtl" className="mt-2 text-left font-urdu text-xl leading-loose text-rose-400">زبان اور کہانیاں</p>
        <p className="mt-2">Stories and characters from Urdu literature.</p>
        <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">{books.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </section>
    </main>
  );
}
