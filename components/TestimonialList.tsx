'use client'

import { testimonials } from '@/constants/index'
import Image from 'next/image'

export default function TestimonialList() {
  if (testimonials.length === 0) return null

  return (
    <section className="w-full py-16 px-4 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-heading text-center mb-12">What Our Travelers Say</h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-neutral-50 rounded-lg p-6 shadow hover:shadow-md transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.location}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm mb-4">&ldquo;{t.quote}&rdquo;</p>
              <div className="flex gap-1">
                {Array.from({ length: t.rating }, (_, i) => (
                  <span key={i} className="text-orange-400">★</span>
                ))}
                {Array.from({ length: 5 - t.rating }, (_, i) => (
                  <span key={i} className="text-gray-300">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
