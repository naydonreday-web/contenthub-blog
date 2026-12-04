import { motion } from 'motion/react'
import { Search } from 'lucide-react'
import { Link } from 'react-router'

import { PostCard } from '../components/PostCard'
import { Button, buttonClass, Container, SectionHeading } from '../components/ui'
import { featuredPosts } from '../data'
import { useMeta } from '../lib/meta'
import { useUi } from '../lib/ui'

/** 404. The Worker also returns status 404 for these URLs (see worker/index.ts). */
export function NotFound() {
  useMeta({ title: 'Page not found' })
  const { openSearch } = useUi()
  return (
    <Container className="pt-14 sm:pt-20">
      <div className="mx-auto max-w-[640px] text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden
          className="bg-gradient-to-b from-ink to-ink/25 bg-clip-text text-[120px] leading-none font-extrabold tracking-[-0.06em] text-transparent sm:text-[168px]"
        >
          404
        </motion.p>
        <h1 className="mt-4 text-[30px] leading-tight font-bold tracking-[-0.02em] sm:text-[38px]">This page went to press without us</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-muted">The link may be old, or the article may have moved. Search for it, or start from the front page.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <Button size="lg" onClick={openSearch}>
            <Search className="size-4.5" /> Search articles
          </Button>
          <Link to="/" className={buttonClass('secondary', 'lg')}>
            Go to the front page
          </Link>
        </div>
      </div>
      <SectionHeading title="Popular right now" className="mt-24" />
      <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {featuredPosts()
          .slice(0, 3)
          .map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
      </div>
    </Container>
  )
}
