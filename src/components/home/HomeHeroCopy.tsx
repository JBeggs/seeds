import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'
import { HOME_HERO_COPY } from '@/lib/storefront-copy'

/**
 * Approved Seeds home hero text and CTAs. Used for both the default hero and CMS-backed
 * hero images so backend titles like "Seeds" never override storefront copy.
 */
export default function HomeHeroCopy() {
  return (
    <div className="max-w-2xl">
      <p className="text-sm md:text-base uppercase tracking-[0.2em] text-on-dark-muted mb-4">
        {HOME_HERO_COPY.eyebrow}
      </p>
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
        {HOME_HERO_COPY.headline}
      </h1>
      <p className="text-lg md:text-xl text-on-dark-muted mb-8 max-w-xl">{HOME_HERO_COPY.subheadline}</p>
      <div className="flex flex-wrap gap-3 sm:gap-4">
        <Link
          href="/products"
          className="btn btn-accent text-base min-h-11 px-6 py-3 inline-flex items-center"
        >
          <ShoppingBag className="w-5 h-5 mr-2" />
          {HOME_HERO_COPY.primaryCta}
        </Link>
        <Link
          href="/products"
          className="btn btn-secondary-on-dark text-base min-h-11 px-6 py-3 inline-flex items-center"
        >
          {HOME_HERO_COPY.secondaryCta}
        </Link>
      </div>
    </div>
  )
}