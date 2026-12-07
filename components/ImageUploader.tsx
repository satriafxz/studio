'use client';

import { useState } from 'react';

interface UploadedImage {
  url: string;
  name: string;
}

export default function ImageUploader() {
  const [images, setImages\] = useState<UploadedImage[\]>([\]);

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
 const files = e.target.files;
 if (!files) return;

 const newImages: UploadedImage[\] = Array.from(files).map((file) => ({
 url: URL.createObjectURL(file),
 name: file.name,
 }));

 setImages((prev) => [...prev, ...newImages\]);
  }

  return (
 <div>
 <input type="file" multiple accept="image/*" onChange={handleFiles} />
 <div>
 {images.map((img, i) => (
 <img key={i} src={img.url} alt={img.name} width={120} />
 ))}
 </div>
 </div>
  );
}
