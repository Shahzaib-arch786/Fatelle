import Link from "next/link";
import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import Cover from "@/components/Cover";
import { novels } from "@/data/novels";

const shelves = [
  ["Dark romance", "section=dark-romance"], ["Spiritual", "q=spiritual"], ["Marriage stories", "q=marriage"],
  ["Mystery", "q=mystery"], ["Second chance", "q=second chance"], ["Enemies to lovers", "q=enemies to lovers"],
];

export default function Home() {
  const featured = ["peer-e-kamil", "pride-and-prejudice", "namal", "the-love-hypothesis"].map((id) => novels.find((b) => b.id === id));
  return (
    <main>
      <Header />
      <section className="hero">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <h1 className="font-display text-5xl font-bold leading-tight md:text-6xl">Find the story that feels like yours</h1>
            <p className="mt-5 max-w-md text-lg leading-8">Urdu and English novels, chosen by the mood, tropes and endings you love.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/preferences" className="rounded-full bg-rose-400 px-7 py-3.5 font-bold text-white hover:bg-rose-500">Find my story</Link>
              <Link href="/explore" className="rounded-full border-2 border-plum-900 px-7 py-3 font-bold hover:bg-white">Browse all books</Link>
            </div>
          </div>
          <div className="flex justify-center">
            {featured.slice(0, 3).map((book, i) => (
              <Link key={book.id} href={`/novel/${book.id}`} className={`w-1/3 max-w-[11rem] ${["-rotate-6 translate-y-4", "z-10", "rotate-6 translate-y-4"][i]}`}>
                <div className="float" style={{ animationDelay: `${i}s` }}><Cover book={book} /></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="font-display text-3xl font-bold">Pick a shelf</h2>
        <div className="mt-6 flex flex-wrap gap-3">
          {shelves.map(([name, query]) => <Link key={name} href={`/explore?${query}`} className="rounded-full bg-rose-100 px-5 py-3 font-bold hover:bg-rose-400 hover:text-white">{name}</Link>)}
        </div>
        <h2 className="mt-14 font-display text-3xl font-bold">Reader favourites</h2>
        <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4">{featured.map((book) => <BookCard key={book.id} book={book} />)}</div>
      </section>
      <footer className="bg-plum-900 px-5 py-10 text-center text-rose-100">
        <p className="font-display text-2xl">Fatelle</p>
        <p className="mt-1 text-sm">Find the story that feels like yours</p>
      </footer>
    </main>
  );
}
