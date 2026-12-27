import Link from "next/link";
import BookCard from "@/components/BookCard";
import { getDetails } from "@/data/details";
import { links } from "@/data/links";
import Cover from "@/components/Cover";
import Header from "@/components/Header";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { novels } from "@/data/novels";

export function generateStaticParams() {
  return novels.map((book) => ({ slug: book.id }));
}

export default function NovelPage({ params }) {
  const book = novels.find((item) => item.id === params.slug);
  if (!book) return <main className="p-10">Novel not found.</main>;
  const details = getDetails(book.title);
  const similar = novels.filter((b) => b.id !== book.id).map((b) => [b, b.tags.filter((t) => book.tags.includes(t)).length + (b.language === book.language ? 0.5 : 0)]).sort((a, b) => b[1] - a[1]).slice(0, 4);
  return <main className="min-h-screen">
    <Header />
    <section className="mx-auto grid max-w-5xl gap-10 px-5 py-12 md:grid-cols-[280px_1fr] md:py-20">
      <Cover book={book} className="w-full max-w-[280px] self-start justify-self-center" />
      <div className="self-center"><p className="text-xs font-semibold text-rose-400">{book.language} {book.contentType || "novel"}</p><h1 className="mt-3 font-display text-4xl text-plum-900 md:text-5xl">{book.title}</h1><p className="mt-3 text-lg text-plum-700">{book.author}</p><div className="mt-7"><p className="mb-3 text-xs font-semibold uppercase tracking-widest text-plum-700">Genres & tropes</p><div className="flex flex-wrap gap-2">{book.tags.map(tag=><span key={tag} className="rounded-full bg-rose-100 px-3 py-1.5 text-xs text-plum-700">{tag}</span>)}</div></div>{details.length === 0 && <p className="mt-8 rounded-2xl bg-white p-5">The summary for this book is coming soon.</p>}<div className="mt-7 rounded-2xl bg-plum-800 p-5 text-white"><h3 className="font-display text-xl">Ready to read?</h3><p className="mt-2 text-sm leading-6 text-white">{links[book.id] ? "Read this book online." : "Look for a copy to buy or borrow."}</p><a href={links[book.id] || `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(book.title+" "+book.author)}`} target="_blank" rel="noreferrer" className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-sm font-bold text-plum-900">{links[book.id] ? "Read now" : "Find a copy"}</a></div></div>
    </section>
  {details.length > 0 && <section className="mx-auto max-w-5xl space-y-6 px-5 pb-12">{details.map(([label, body]) => <div key={label} className="rise rounded-2xl bg-white p-6"><h2 className="font-display text-2xl font-bold">{label}</h2><p className="mt-2 whitespace-pre-line leading-7">{body}</p></div>)}</section>}
  <section className="mx-auto max-w-5xl px-5 pb-16"><h2 className="mb-6 font-display text-3xl font-bold">You may also like</h2><div className="grid grid-cols-2 gap-6 md:grid-cols-4">{similar.map(([b])=><BookCard key={b.id} book={b}/>)}</div></section>
  </main>;
}
