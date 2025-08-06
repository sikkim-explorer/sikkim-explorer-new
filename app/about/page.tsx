import Image from 'next/image'
import Testimonials from '@/components/TestimonialList'
import DestinationSection from '@/components/DestinationSection'

export default function AboutPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16 space-y-24">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl font-heading mb-4">About Sikkim Explorer</h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          We specialize in wellness tourism with a deep focus on promoting Sikkim’s rich culture and heritage through curated experiences.
        </p>
      </section>

      {/* Team Section */}
      <section>
        <h2 className="text-2xl font-heading mb-8 text-center">Meet the Team</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white shadow-md rounded-xl p-6 text-center">
            <Image src="/assets/images/team/member1.jpg" alt="Founder 1" width={120} height={120} className="rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Sumiran Adhikari</h3>
            <p className="text-gray-600 mt-2 text-sm">Sumiran has been working in the travel and hospitality sector since the past 7 years.</p>
          </div>
          <div className="bg-white shadow-md rounded-xl p-6 text-center">
            <Image src="/assets/images/team/member2.jpg" alt="Founder 2" width={120} height={120} className="rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-semibold">Hemant Adhikari</h3>
            <p className="text-gray-600 mt-2 text-sm">
              Hemant has over 4 years of experience in the travel industry, specializing in creating personalized travel experiences that connect visitors with Sikkim's natural beauty and cultural richness.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section>
        <Testimonials />
      </section>

      {/* Destinations Preview Section */}
      <section>
        <DestinationSection />
      </section>
    </main>
  )
}
