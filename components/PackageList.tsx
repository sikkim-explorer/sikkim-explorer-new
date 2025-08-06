'use client'

import { packages } from '@/constants'
import Image from 'next/image'
import { useState } from 'react'
import DestinationModal from './DestinationModal'
import { useRouter } from 'next/navigation'

export default function PackageList() {
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>()
  const router = useRouter()

  const handleCardClick = (pkgId: string) => {
    router.push(`/packages/${pkgId}`)
  }

  const handleEnquire = (pkgId: string) => {
    setSelectedPackage(pkgId) // ← pass id just like PackagePageClient
    setModalOpen(true)
  }

  return (
    <section className="w-full py-20 px-4 md:px-12 bg-white relative animate-fade-in">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-heading text-center mb-12">Our Packages</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="relative rounded-md overflow-hidden shadow-md hover:shadow-xl transition duration-300 bg-white group cursor-pointer"
              onClick={() => handleCardClick(pkg.id)}
            >
              <Image
                src={pkg.image}
                alt={pkg.title}
                width={400}
                height={250}
                className="w-full h-56 object-cover transition duration-300 group-hover:blur-sm"
              />

              {/* Enquire Now Circle (only visible on hover) */}
              <div className="absolute top-4 right-4 hidden group-hover:flex z-20 transition">
                <button
                  className="bg-yellow-300 text-black font-bold text-sm rounded-full w-24 h-24 flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-white hover:text-orange-500 hover:border hover:border-orange-500 leading-tight"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEnquire(pkg.id) // ← using pkg.id just like PackagePageClient
                  }}
                >
                  Enquire
                  <br />
                  Now
                </button>
              </div>

              {/* Text Overlay */}
              <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4">
                <h3 className="text-2xl font-bold text-white mb-1">
                  {pkg.title}
                </h3>
                <p className="text-sm text-white/90">{pkg.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pass package id to modal */}
      <DestinationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        destination={selectedPackage}
      />
    </section>
  )
}
