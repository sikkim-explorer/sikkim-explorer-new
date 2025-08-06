'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function MasonryGallery({ images }: { images: string[] }) {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <>
      <div className="columns-2 sm:columns-3 gap-2 max-h-[70vh] overflow-y-show">
        {images.map((src, idx) => (
          <div
            key={idx}
            className="mb-4 break-inside-avoid cursor-pointer"
            onClick={() => setSelected(src)}
          >
            <Image
              src={src}
              alt={`Gallery ${idx}`}
              width={600}
              height={400}
              className="w-full h-auto rounded-md object-cover transition-transform hover:scale-105"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center px-4" onClick={() => setSelected(null)}>
          <Image src={selected} alt="Full Image" width={1200} height={800} className="max-h-[90vh] rounded shadow-lg" />
          <button className="absolute top-4 right-6 text-white text-3xl font-bold" onClick={() => setSelected(null)}>×</button>
        </div>
      )}
    </>
  )
}
