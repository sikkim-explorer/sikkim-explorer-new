'use client'

import { useState } from 'react'
import TripForm from '@/components/TripForm'
import MasonryGallery from '@/components/MasonryGallery'
import { packages } from '@/constants'

export default function PackagePageClient({ pkg }: { pkg: (typeof packages)[0] }) {
  const { title, duration, itinerary, inclusions, exclusions, gallery, id } = pkg

  const [formOpen, setFormOpen] = useState(false)

  return (
    <>
      {/* HERO */}
      <section
  className="py-32 px-6 md:px-12 text-center text-white bg-cover bg-center relative"
  style={{
    backgroundImage: `url(${pkg.image})`,
  }}
>
  <div className="absolute inset-0 bg-black/40 z-0" />
  <div className="relative z-10 animate-fade-in">
    <h1 className="text-4xl font-bold mb-2">{title}</h1>
    <p className="text-lg mb-2">{pkg.summary}</p>
    <span className="inline-block bg-orange-100 text-orange-600 text-sm font-medium px-3 py-1 rounded-full mb-4">
      {duration}
    </span>
    <div>
      <button
        onClick={() => setFormOpen(true)}
        className="mt-4 px-6 py-3 bg-orange-500 text-white rounded-md font-medium hover:bg-orange-600 transition"
      >
        Enquire Now
      </button>
    </div>
  </div>
</section>


      {/* ITINERARY + GALLERY */}
      <section className="py-12 px-6 md:px-12 bg-neutral-50 animate-fade-in">
        <h2 className="text-2xl font-bold mb-6">Day-Wise Itinerary</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Accordion */}
          <div className="md:col-span-2 space-y-4">
            {itinerary?.map((day, index) => (
              <details
                key={index}
                className="group bg-white border border-gray-200 rounded-md transition-all overflow-hidden"
              >
                <summary className="cursor-pointer p-4 font-medium bg-white hover:bg-orange-50 group-open:bg-orange-50 group-open:text-orange-700 transition">
                  {day.day}
                </summary>
                <div className="p-4 text-sm text-gray-700 whitespace-pre-line animate-accordion">
                  {day.content}
                </div>
              </details>
            ))}
          </div>

          {/* Gallery */}
          <div className="space-y-4 flex flex-col animate-fade-in">
            <MasonryGallery images={gallery || []} />
            <button
              onClick={() => setFormOpen(true)}
              className="mt-6 w-full py-3 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </section>

      {/* Inclusions & Exclusions */}
      <section className="py-12 px-6 md:px-12 bg-white grid md:grid-cols-2 gap-10 animate-fade-in">
        <div>
          <h3 className="text-xl font-semibold mb-2">Inclusions</h3>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {pkg.inclusions?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-2">Exclusions</h3>
          <ul className="list-disc list-inside text-sm text-gray-700">
            {pkg.exclusions?.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trip Form Popup */}
      {formOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white p-6 rounded-xl w-full max-w-lg relative shadow-lg">
            <button
              onClick={() => setFormOpen(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold"
            >
              
            </button>
            <h3 className="text-xl font-heading mb-4 text-center">Plan your Trip</h3>
            <TripForm presetPackage={pkg.id} />
          </div>
        </div>
      )}
    </>
  )
}
