'use client'

import { useState } from 'react'
import Image from 'next/image'
import TripForm from './TripForm'
import DestinationModal from './DestinationModal'


export default function Hero() {
  const [open, setOpen] = useState(false)

  return (
    <section className="relative w-full overflow-hidden">

      <Image
        src="/hero.jpg"
        alt="Sikkim tour packages"
        layout="fill"
        objectFit="cover"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 z-10" />

      {/* Content */}
      <div className="relative z-20 flex flex-col md:flex-row h-54 md:h-[100vh] items-center justify-center px-4 md:px-4 gap-8 lg:gap-48 py-16">
        <div className="text-white max-w-xl text-center md:text-left animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-heading mb-4">Plan Your Sikkim Trip</h1>
          <p className="text-lg md:text-xl">Sikkim & Darjeeling Tour Packages</p>

          {/* Mobile Trigger */}
          <button
            onClick={() => setOpen(true)}
            className="mt-6 md:hidden px-6 py-3 bg-orange-500 text-white rounded-md font-button hover:bg-orange-600 transition"
          >
            Customize Your Itinerary
          </button>

        </div>

        <div className="hidden md:block w-full max-w-md bg-[#fffcfa] backdrop-blur-md p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-heading mb-4 justify-self-center">Customize your Sikkim trip itinerary</h2>
          <TripForm />
        </div>
      </div>

      {/* ✅ Reuse DestinationModal */}
      <DestinationModal
        open={open}
        onClose={() => setOpen(false)}
        destination="Sikkim"
      />

    </section>
  )
}
