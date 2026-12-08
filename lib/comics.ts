import comics from "@/data/comics.json";

export type Comic = (typeof comics)\[number\];

export function getAllComics(): Comic\[\] {
  return \[...comics\].sort(
 (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getComicBySlug(slug: string): Comic | undefined {
  return comics.find((c) => c.slug === slug);
}

