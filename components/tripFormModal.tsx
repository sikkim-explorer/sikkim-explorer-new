'use client'

import { useEffect } from 'react'
import TripForm from './TripForm'

type Props = {
  open: boolean
  onClose: () => void
}

export default function TripFormModal({ open, onClose }: Props) {
  // Prevent scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : 'auto'
  }, [open])

  if (!open) return null

  return (
       <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div className="bg-[#fffcfa] max-w-md w-full p-6 rounded-xl relative shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-800 text-2xl font-bold"
        >
          ×
        </button>
        <h3 className="text-xl font-heading mb-4 text-center">Customize Your Trip</h3>
        <TripForm />
      </div>
    </div>
  )
}
