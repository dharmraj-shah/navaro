import { notFound } from 'next/navigation'
import { getBlogPost, getRelatedPosts } from '@/app/data/blog'
import BlogPostClient from '@/app/components/blog/BlogPostClient'

export function generateStaticParams() {
  return [
    { slug: 'week-in-bali-trip-walkthrough' },
    { slug: '10-things-solo-travel' },
    { slug: 'how-to-pick-the-right-travel-group' },
    { slug: 'packing-light-the-navaro-formula' },
    { slug: 'why-small-groups-make-better-travellers' },
    { slug: 'first-time-solo-travel-guide' },
    { slug: 'kyoto-in-autumn' },
    { slug: 'solo-travel-myths-debunked' },
    { slug: 'morocco-what-to-expect' },
    { slug: 'how-navaro-chooses-destinations' },
  ]
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()
  const related = getRelatedPosts(slug, 2)
  return <BlogPostClient post={post} related={related} />
}