'use client'

import { useEffect } from 'react'
import Image from 'next/image'

type Props = {
  open: boolean
  onClose: () => void
  destination?: {
    title: string
    image: string
    description: string
  }
  onEnquire: () => void
}

export default function DestinationInfoModal({ open, onClose, destination, onEnquire }: Props) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  if (!open || !destination) return null

  return (
    
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#fffcfa] max-w-lg w-full p-6 rounded-xl relative shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          ×
        </button>
        <Image
          src={destination.image}
          alt={destination.title}
          width={600}
          height={300}
          className="rounded-md object-cover mb-4"
        />
        <h3 className="text-xl font-heading mb-2">{destination.title}</h3>
        <p className="text-sm text-gray-700 mb-6">{destination.description}</p>
        <button
          onClick={() => {
            onClose()
            onEnquire()
          }}
          className="w-full py-3 bg-orange-500 text-white rounded-md font-button hover:bg-orange-600 transition"
        >
          Enquire Now
        </button>
      </div>
    </div>
  )
}
