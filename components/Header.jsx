import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-rose-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="font-display text-3xl font-bold text-rose-400">Fatelle</Link>
        <nav className="order-last flex w-full gap-6 text-sm font-semibold md:order-none md:w-auto">
          <Link href="/explore" className="hover:text-rose-400">Explore</Link>
          <Link href="/urdu" className="hover:text-rose-400">Urdu novels</Link>
          <Link href="/english" className="hover:text-rose-400">English books</Link>
        </nav>
        <Link href="/preferences" className="rounded-full bg-rose-400 px-5 py-2.5 text-sm font-bold text-white hover:bg-rose-500">Find my story</Link>
      </div>
    </header>
  );
}
