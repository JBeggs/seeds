import Link from 'next/link'
import SafeImage from '@/components/media/SafeImage'
import HomeHeroCopy from '@/components/home/HomeHeroCopy'
import type { PageHero } from '@/lib/page-hero'

/** Matches `DefaultHomeHero` / CMS hero so layout does not jump when an image is uploaded. */
const HERO_SECTION_LAYOUT =
  'relative overflow-hidden flex flex-col justify-center min-h-[24rem] sm:min-h-[28rem] md:min-h-[32rem]'

/**
 * Renders the uploaded hero markup for a page. Mirrors the home-page hero
 * styling (full-bleed image + gradient overlay + left-aligned text block).
 *
 * **Home:** Always shows approved Seeds copy (`HomeHeroCopy`) over the uploaded image.
 */
export default function PageHeroView({
  hero,
  pageSlug,
}: {
  hero: PageHero
  pageSlug: string
  company?: import('@/lib/company-shared').Company
}) {
  const isHome = pageSlug === 'home'
  const hasCta = Boolean(hero.ctaLabel && hero.ctaHref)

  return (
    <section className={HERO_SECTION_LAYOUT}>
      <div className="absolute inset-0">
        <SafeImage
          src={hero.imageUrl}
          alt=""
          kind="hero"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0"
          imgClassName="object-cover"
        />
        <div className="absolute inset-0 hero-gradient-overlay" aria-hidden />
      </div>

      <div className="relative container-wide py-20 md:py-28 text-on-dark w-full">
        {isHome ? (
          <HomeHeroCopy />
        ) : (
          <div className="max-w-2xl">
            {hero.title?.trim() && (
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-4">
                {hero.title.trim()}
              </h1>
            )}
            {hero.subtitle?.trim() && (
              <p className="text-lg md:text-xl text-on-dark-muted mb-8 max-w-xl">{hero.subtitle}</p>
            )}
            {hasCta && (
              <div className="flex flex-wrap gap-4">
                <Link href={hero.ctaHref!} className="btn btn-accent text-base min-h-11 px-6 py-3">
                  {hero.ctaLabel}
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}