"use client";
import { useState } from "react";

const art = [
  [/dark/i, "🥀", "from-[#2b1033] to-[#8c1648]"],
  [/spirit|faith/i, "☾", "from-[#31206b] to-[#7440e0]"],
  [/myster|thrill|detect|suspense|crime|secret/i, "🗝", "from-[#14304a] to-[#1f7a80]"],
  [/fantasy|magic|time/i, "✦", "from-[#4b1d8f] to-[#c43fae]"],
  [/histor|class|society|partition|literary|philosoph/i, "❦", "from-[#6b2d2d] to-[#c4673f]"],
  [/./, "✿", "from-[#d6246e] to-[#ff7eb3]"],
];
export default function Cover({ book, className = "" }) {
  const [failed, setFailed] = useState(null);
  const text = [book.section, ...book.tags].join(" ");
  const [, icon, colors] = art.find(([re]) => re.test(text));
  return (
    <div className={`cover relative flex aspect-[2/3] flex-col items-center justify-between overflow-hidden rounded-r-xl bg-gradient-to-br p-4 text-center text-white shadow-soft ${colors} ${className}`}>
      <p className="font-display text-lg font-bold leading-tight">{book.title}</p>
      <span aria-hidden className="text-6xl opacity-80">{icon}</span>
      <p className="text-sm">{book.author}</p>
      {failed !== book.id && <img src={`/covers/${book.id}.jpg`} alt={`Cover of ${book.title}`} onError={() => setFailed(book.id)} className="absolute inset-0 h-full w-full object-cover" />}
    </div>
  );
}
