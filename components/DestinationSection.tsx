'use client'

import { useState } from 'react'
import Image from 'next/image'
import { destinationInfo } from '@/constants/index'
import DestinationInfoModal from './destinationInfoModal'
import TripFormModal from './tripFormModal'

export default function DestinationSection() {
  const [infoOpen, setInfoOpen] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const [selected, setSelected] = useState<{
    title: string
    image: string
    description: string
  } | null>(null)

  const handleClick = (id: string) => {
    const dest = destinationInfo.find((d) => d.id === id)
    if (dest) {
      setSelected(dest)
      setInfoOpen(true)
    }
  }

  return (
    <section className="w-full py-16 px-4 md:px-12 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-heading text-center mb-12">Popular Destinations</h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {destinationInfo.map((dest) => (
            <button
              key={dest.id}
              onClick={() => handleClick(dest.id)}
              className="rounded-xl overflow-hidden shadow hover:shadow-lg transition focus:outline-none"
            >
              <Image
                src={dest.image}
                alt={dest.title}
                width={300}
                height={200}
                className="w-full h-40 object-cover"
              />
              <div className="bg-white p-3 text-center font-semibold">{dest.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Destination Info Modal */}
      <DestinationInfoModal
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        destination={selected ?? undefined}
        onEnquire={() => {
          setInfoOpen(false)
          setFormOpen(true)
        }}
      />

      {/* Trip Form Modal */}
      <TripFormModal open={formOpen} onClose={() => setFormOpen(false)} />
    </section>
  )
}
