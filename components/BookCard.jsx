import Link from "next/link";
import Cover from "./Cover";

export default function BookCard({ book }) {
  return (
    <Link href={`/novel/${book.id}`} className="group block">
      <Cover book={book} className="transition-transform group-hover:-translate-y-1" />
      <h3 className="mt-3 font-display text-lg leading-snug group-hover:text-rose-400">{book.title}</h3>
      <p className="text-sm text-plum-700">{book.language}, {book.tags.slice(0, 2).join(", ")}</p>
    </Link>
  );
}
