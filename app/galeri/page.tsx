import Link from "next/link";
import Image from "next/image";
import { getAllComics } from "@/lib/comics";

export const metadata = {
  title: "Galeri Komik",
  description: "Kumpulan komik yang sudah dibuat.",
};

export default function GaleriPage() {
  const comics = getAllComics();

  return (
 <main className="mx-auto max-w-5xl px-4 py-10">
 <h1 className="mb-8 text-3xl font-bold">Galeri Komik</h1>

 {comics.length === 0 ? (
 <p className="text-gray-500">Belum ada komik. Cek lagi nanti ya.</p>
 ) : (
 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
 {comics.map((comic) => (
 <Link
 key={comic.slug}
 href={`/komik/${comic.slug}`}
 className="group overflow-hidden rounded-xl border transition hover:shadow-lg"
 >
 <div className="relative aspect-[3/4] bg-gray-100">
 <Image
 src={comic.thumbnail}
 alt={comic.judul}
 fill
 className="object-cover transition group-hover:scale-105"
 sizes="(max-width: 640px) 100vw, 33vw"
 />
 </div>
 <div className="p-4">
 <h2 className="font-semibold">{comic.judul}</h2>
 <p className="mt-1 line-clamp-2 text-sm text-gray-600">
 {comic.deskripsi}
 </p>
 <p className="mt-2 text-xs text-gray-400">
 {new Date(comic.createdAt).toLocaleDateString("id-ID", {
 day: "numeric",
 month: "long",
 year: "numeric",
 })}
 </p>
 </div>
 </Link>
 ))}
 </div>
 )}
 </main>
  );
}
