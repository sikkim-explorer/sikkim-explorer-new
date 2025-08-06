'use client'

import { useEffect } from 'react'
import TripForm from './TripForm'

type Props = {
  open: boolean
  onClose: () => void
  destination?: string
}

const destinationToPackageMap: Record<string, string> = {
  // Package Cards
  'east-west': 'East Sikkim + West Sikkim',
  'complete-sikkim': 'The Whole of Sikkim',
  'sikkim-darjeeling': 'Sikkim + Darjeeling',

  // Destinations
  lachung: 'North Sikkim',
  'nathula-pass': 'East Sikkim',
  'tsomgo-lake': 'East Sikkim',
  pelling: 'West Sikkim',
}


export default function DestinationModal({ open, onClose, destination }: Props) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = 'auto'
  }, [open])

  if (!open) return null

  const presetPackage = destination ? destinationToPackageMap[destination] : undefined

  return (
   <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#fffcfa] max-w-lg w-full p-6 rounded-xl relative shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          ×
        </button>
        <h3 className="text-xl font-heading mb-4">
          Plan your Trip
        </h3>

        <TripForm presetPackage={destination} />

      </div>
    </div>
  )
}
