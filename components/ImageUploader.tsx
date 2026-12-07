"use client";

import { useState } from "react";

type UploadedImage = {
  id: string;
  url: string;
  name: string;
};

export default function ImageUploader() {
  const \[images, setImages\] = useState<UploadedImage\[\]>(\[\]);

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
 const files = e.target.files;
 if (!files) return;

 const newImages: UploadedImage\[\] = Array.from(files).map((file) => ({
 id: crypto.randomUUID(),
 url: URL.createObjectURL(file),
 name: file.name,
 }));

 setImages((prev) => \[...prev, ...newImages\]);
 e.target.value = "";
  }

  function removeImage(id: string) {
 setImages((prev) => {
 const target = prev.find((img) => img.id === id);
 if (target) URL.revokeObjectURL(target.url);
 return prev.filter((img) => img.id !== id);
 });
  }

  return (
 <div className="space-y-6">
 <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition">
 <span className="text-4xl">📁</span>
 <span className="mt-2 text-sm text-gray-600">
 Klik untuk pilih gambar
 </span>
 <span className="text-xs text-gray-400">PNG, JPG, WEBP</span>
 <input
 type="file"
 accept="image/*"
 multiple
 onChange={handleFiles}
 className="hidden"
 />
 </label>

 {images.length > 0 && (
 <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
 {images.map((img) => (
 <div
 key={img.id}
 className="relative group rounded-lg overflow-hidden border"
 >
 {/* eslint-disable-next-line @next/next/no-img-element */}
 <img
 src={img.url}
 alt={img.name}
 className="w-full h-40 object-cover"
 />
 <button
 onClick={() => removeImage(img.id)}
 className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7 text-sm opacity-0 group-hover:opacity-100 transition"
 aria-label="Hapus gambar"
 >
 ✕
 </button>
 <p className="text-xs text-gray-500 p-2 truncate">{img.name}</p>
 </div>
 ))}
 </div>
 )}
 </div>
  );
}
