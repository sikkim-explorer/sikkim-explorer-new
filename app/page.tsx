import Hero from '@/components/Hero'
import PackageList from '@/components/PackageList'
import DestinationSection from '@/components/DestinationSection'
import TestimonialList from '@/components/TestimonialList'
import FloatingActions from '@/components/floatingActions'

export default function HomePage() {
  return (
    <main className="flex flex-col items-center">
      <Hero />
      <PackageList />
      <DestinationSection />
       <TestimonialList />
       <FloatingActions />
    </main>
  )
}
