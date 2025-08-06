// app/packages/[slug]/page.tsx (Server Component)
import { notFound } from 'next/navigation'
import { packages } from '@/constants'
import PackagePageClient from './PackagePageClient'

type Props = {
  params: {
    slug: string
  }
}

export default function Page({ params }: Props) {
  const pkg = packages.find((p) => p.id === params.slug)
  if (!pkg) return notFound()

  return <PackagePageClient pkg={pkg} />
}
