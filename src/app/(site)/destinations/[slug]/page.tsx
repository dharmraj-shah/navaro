import TripDetailClient from '@/app/components/destinations/TripDetailClient'
import { destinations } from '@/app/data/destinations'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return destinations.map((dest) => ({ slug: dest.slug }))
}

export default async function TripDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const dest = destinations.find(d => d.slug === slug)
  if (!dest) notFound()

  return <TripDetailClient dest={dest} />
}