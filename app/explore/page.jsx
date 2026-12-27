"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Search, SlidersHorizontal, ArrowLeft } from "lucide-react";
import BookCard from "@/components/BookCard";
import { novels } from "@/data/novels";

export default function ExplorePage() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("All");
  const [section, setSection] = useState("All");
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get("q") || "");
    setSection(params.get("section") || "All");
  }, []);
  const filtered = useMemo(() => novels.filter((book) => {
    const q = query.toLowerCase();
    const matchesQuery = !q || [book.title, book.author, ...book.tags].join(" ").toLowerCase().includes(q);
    const matchesLanguage = language === "All" || book.language === language;
    const matchesSection = section === "All" || book.section === section;
    return matchesQuery && matchesLanguage && matchesSection;
  }), [query, language, section]);

  return <main className="min-h-screen ">
    <Header />
    <section className="mx-auto max-w-7xl px-5 py-12 md:px-10">
      
      <h1 className="mt-3 font-display text-4xl text-plum-900 md:text-5xl">Explore stories</h1>
      <p className="mt-3 max-w-xl text-sm leading-7 text-plum-700">Browse the collection across Urdu and English, or search by title, author or trope.</p>
      <div className="mt-8 grid gap-3 ">
        <label className="flex items-center gap-3 rounded-full border border-rose-200 bg-white px-5 py-3"><Search className="h-4 w-4 text-rose-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search a title, author or trope..." className="w-full bg-transparent text-sm outline-none placeholder:text-plum-700"/></label>
        
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {[["All books","All","All"],["Urdu","Urdu","All"],["English","English","All"],["Dark romance","All","dark-romance"]].map(([name,l,sec])=><button key={name} aria-pressed={language===l&&section===sec} onClick={()=>{setLanguage(l);setSection(sec);setQuery("")}} className={`rounded-full px-5 py-2 font-bold ${language===l&&section===sec?"bg-rose-400 text-white":"bg-white"}`}>{name}</button>)}
        {["Spiritual","Mystery","Marriage","Second chance"].map(t=><button key={t} aria-pressed={query===t} onClick={()=>setQuery(query===t?"":t)} className={`rounded-full px-5 py-2 font-bold ${query===t?"bg-lavender-500 text-white":"bg-lavender-200"}`}>{t}</button>)}
      </div>
      <div className="mt-8 flex items-center justify-between"><p className="text-sm text-plum-700"><span className="font-semibold text-plum-900">{filtered.length}</span> stories found</p></div>
      <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">{filtered.map(book=><BookCard key={book.id} book={book}/>)}</div>
      {filtered.length===0 && <div className="rounded-2xl border border-dashed border-rose-200 bg-white p-12 text-center text-sm text-plum-700">No stories match those filters. Try another search.</div>}
    </section>
  </main>;
}
