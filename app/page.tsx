import ImageUploader from "../components/ImageUploader";

export default function Home() {
  return (
 <main className="min-h-screen bg-gray-50 py-10 px-4">
 <div className="max-w-3xl mx-auto">
 <h1 className="text-3xl font-bold text-gray-800 mb-2">
 Comic Studio 🎨
 </h1>
 <p className="text-gray-500 mb-8">
 Upload gambar untuk mulai membuat komik.
 </p>
 <ImageUploader />
 </div>
 </main>
  );
}
