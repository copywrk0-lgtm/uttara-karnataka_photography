import { stories } from '@/data/site'
import Link from 'next/link'
import Image from 'next/image'

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const story = stories.find(x => x.slug === slug) || stories[0]
  return {
    title: `${story.title} | Uttara Karnataka Photography`,
    description: story.subtitle,
  }
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const story = stories.find(x => x.slug === slug) || stories[0]

  return (
    <main className="detail-page">
      <Link href="/">← Back</Link>
      <p className="kicker">STORY / {story.slug.toUpperCase()}</p>
      <h1>{story.title}</h1>
      <p>{story.description}</p>
      <Image
        src={story.cover}
        alt={`${story.title} — wedding photograph`}
        width={1600}
        height={2000}
      />
      <div className="detail-gallery">
        {story.images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={`${story.title} — wedding photograph ${i + 1}`}
            width={1600}
            height={2000}
          />
        ))}
      </div>
    </main>
  )
}