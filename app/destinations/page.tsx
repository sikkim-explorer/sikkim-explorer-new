import { destinationInfo } from '@/constants/index'
import Image from 'next/image'
import TripForm from '@/components/TripForm'

export default function DestinationsPage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-5 gap-10">
      {/* 60% Text Section */}
      <div className="md:col-span-3 space-y-12">
        <h1 className="text-4xl font-heading mb-8">Explore Sikkim’s Cultural Destinations</h1>
        {destinationInfo.map((place) => (
          <article key={place.id} className="space-y-4">
            <h2 className="text-2xl font-heading">{place.title}</h2>
            <Image
              src={place.image}
              alt={place.title}
              width={800}
              height={400}
              className="w-full rounded-xl object-cover"
            />
            <p className="text-sm text-gray-700 leading-relaxed">{place.description}</p>
          </article>
        ))}
      </div>

      {/* 40% Sticky Form */}
      <aside className="md:col-span-2 h-fit md:sticky top-40">
        <div className="bg-white p-6 shadow-lg rounded-xl">
          <h3 className="text-xl font-heading mb-4">Plan Your Sikkim Trip</h3>
          <TripForm />
        </div>
      </aside>
    </main>
  )
}
