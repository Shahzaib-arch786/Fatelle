"use client";
import { useState } from "react";
import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import { novels } from "@/data/novels";

const steps = [
  ["mood", "What are you in the mood for?", ["Romance", "Emotional", "Mystery", "Spiritual", "Magical"]],
  ["genre", "Which worlds do you enjoy?", ["Thriller", "Fantasy", "Classic or historical", "Literary fiction", "Dark romance"]],
  ["trope", "Any favourite tropes?", ["Enemies to lovers", "Marriage", "Second chance", "Friends", "Secrets", "Self-discovery"]],
  ["language", "Which language?", ["Urdu", "English", "Either"]],
];
const match = {
  Romance: /romance|love/i, Emotional: /emotion|traged|drama/i, Mystery: /myster|suspense|detective/i,
  Spiritual: /spirit|faith/i, Magical: /fantasy|magic|time/i, Thriller: /thrill|suspense|crime/i,
  Fantasy: /fantasy|magic/i, "Classic or historical": /class|histor|partition|gothic/i,
  "Literary fiction": /literary|philosoph|society|social/i, "Dark romance": /dark/i,
  "Enemies to lovers": /enemies/i, Marriage: /marriage/i, "Second chance": /second chance/i,
  Friends: /friend/i, Secrets: /secret/i, "Self-discovery": /self|transformation/i,
};

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState({ mood: [], genre: [], trope: [], language: ["Either"] });
  const done = step === steps.length;
  const toggle = (key, v) => setPicked((p) => ({ ...p, [key]: key === "language" ? [v] : p[key].includes(v) ? p[key].filter((x) => x !== v) : [...p[key], v] }));
  const wanted = [...picked.mood, ...picked.genre, ...picked.trope];
  const results = !done ? [] : novels
    .filter((b) => picked.language[0] === "Either" || b.language === picked.language[0])
    .map((b) => ({ book: b, why: wanted.filter((c) => match[c].test([b.section, ...b.tags].join(" "))) }))
    .filter((r) => !wanted.length || r.why.length)
    .sort((a, b) => b.why.length - a.why.length)
    .slice(0, 10);
  const button = "rounded-full border-2 border-rose-400 px-6 py-3 font-bold transition hover:-translate-y-0.5";
  return (
    <main className="min-h-screen">
      <Header />
      <section className="mx-auto max-w-4xl px-5 py-10">
        <div className="h-2 overflow-hidden rounded-full bg-rose-200">
          <div className="h-full bg-rose-400 transition-all duration-500" style={{ width: `${(step / steps.length) * 100}%` }} />
        </div>
        <div key={step} className="rise mt-8 rounded-3xl bg-white p-6 shadow-soft md:p-10">
          <h1 className="font-display text-3xl font-bold">{done ? "Your matches" : steps[step][1]}</h1>
          {!done ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {steps[step][2].map((c) => {
                const key = steps[step][0], on = picked[key].includes(c);
                return <button key={c} aria-pressed={on} onClick={() => toggle(key, c)} className={`${button} ${on ? "pop bg-rose-400 text-white" : ""}`}>{c}</button>;
              })}
            </div>
          ) : results.length ? (
            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {results.map(({ book, why }) => <div key={book.id}><BookCard book={book} />{why.length > 0 && <p className="text-sm font-bold text-rose-400">Matches {why.join(", ")}</p>}</div>)}
            </div>
          ) : <p className="mt-4">No books match those choices yet. Go back and try fewer.</p>}
          <div className="mt-8 flex justify-between">
            <button disabled={!step} onClick={() => setStep(step - 1)} className={`${button} disabled:invisible`}>Back</button>
            <button onClick={() => setStep(done ? 0 : step + 1)} className={`${button} bg-rose-400 text-white`}>{done ? "Start again" : step === steps.length - 1 ? "Show my matches" : "Next"}</button>
          </div>
        </div>
      </section>
    </main>
  );
}
