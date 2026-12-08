import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllComics, getComicBySlug } from "@/lib/comics";

export function generateStaticParams() {
  return getAllComics().map((c) => ({ slug: c.slug }));
}

export default async function KomikPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comic = getComicBySlug(slug);
  if (!comic) notFound();

  return (
 <main className="mx-auto max-w-3xl px-4 py-10">
 <Link href="/galeri" className="text-sm text-blue-600 hover:underline">
 ← Kembali ke galeri
 </Link>

 <h1 className="mt-4 text-3xl font-bold">{comic.judul}</h1>
 <p className="mt-2 text-gray-600">{comic.deskripsi}</p>

 <div className="mt-8 space-y-4">
 {comic.panels.map((src, i) => (
 <Image
 key={src}
 src={src}
 alt={`Panel ${i + 1}`}
 width={1200}
 height={1600}
 className="h-auto w-full rounded-lg"
 />
 ))}
 </div>
 </main>
  );
}
