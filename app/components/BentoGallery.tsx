'use client';

import { useState } from 'react';
import Image from 'next/image';

const images = [
  '/photo_5863789652777569169_y.jpg',
  '/photo_5863789652777569170_y.jpg',
  '/photo_5863789652777569171_y.jpg',
  '/photo_5863789652777569172_y.jpg',
  '/photo_5863789652777569173_y.jpg',
  '/photo_5863789652777569174_y.jpg',
  '/photo_5863789652777569175_y.jpg',
  '/photo_5863789652777569176_y.jpg',
  '/photo_5863789652777569177_y.jpg',
  '/photo_5863789652777569179_y.jpg',
  '/photo_5863789652777569180_y.jpg',
  '/photo_5863789652777569181_y.jpg',
  '/photo_5863789652777569182_y.jpg',
];

export default function BentoGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <>
      <div className="columns-2 md:columns-3 lg:columns-4 gap-2 md:gap-4 w-full max-w-7xl mx-auto p-4 md:p-8">
        {images.map((src, index) => (
          <div
            key={index}
            className="mb-2 md:mb-4 break-inside-avoid"
          >
            <div
              className="relative overflow-hidden rounded-2xl cursor-pointer group"
              onClick={() => setSelectedImage(src)}
            >
              <div className="group-hover:scale-105 transition-transform duration-300 rounded-2xl overflow-hidden">
                <Image
                  src={src}
                  alt={`Tailwind33 båtbild ${index + 1}`}
                  width={800}
                  height={600}
                  className="w-full h-auto"
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  quality={85}
                  priority={index === 0}
                />
              </div>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-2xl" />
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-7xl max-h-[90vh] w-full h-full">
            <Image
              src={selectedImage}
              alt="Fullstorlek"
              fill
              className="object-contain"
              quality={95}
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white text-4xl font-light hover:text-gray-300 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}
