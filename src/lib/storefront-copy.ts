/** Approved Seeds storefront contact details (public). */
export const STOREFRONT_CONTACT = {
  email: 'django.python.pro@gmail.com',
  phoneDisplay: '072 523 5515',
  phoneE164: '+27 72 523 5515',
  phoneFooter: '072 523 5515 (+27 72 523 5515)',
  collectionAddress: '6 Paddle Power Rd, Broederstroom, Brits, North West, South Africa',
} as const

export const STOREFRONT_BRAND_NAME = 'Seeds'

export const STOREFRONT_FOOTER = {
  tagline: 'Seed packs for South African gardens, delivered nationwide.',
  paymentsLine: 'Secure Payments · Powered by Yoco',
  copyright: `© 2026 ${STOREFRONT_BRAND_NAME}. All rights reserved.`,
} as const

export const HOME_HERO_COPY = {
  eyebrow: 'Seed packs delivered across South Africa',
  headline: 'Grow your garden from seed',
  subheadline:
    'Flower, fruit, herb, grass, shrub, succulent, tree and vine seed packs, including indigenous South African favourites like Agapanthus and Strelitzia. Delivery is included in the price.',
  primaryCta: 'Shop All Seeds',
  secondaryCta: 'Browse by Category',
} as const

export const HOME_TRUST_STRIP = [
  {
    title: 'Delivery included',
    body: 'Nationwide courier delivery is already included in every seed pack price.',
  },
  {
    title: 'Eight seed categories',
    body: 'Flowers, fruits, grass, herbs, shrubs, succulents, trees and vines.',
  },
  {
    title: 'Secure checkout',
    body: 'Pay safely online at checkout.',
  },
  {
    title: 'WhatsApp support',
    body: `Questions about seeds or an order? WhatsApp ${STOREFRONT_CONTACT.phoneDisplay}.`,
  },
] as const

export const ABOUT_COPY =
  'Seeds sells seed packs for South African gardens and growers: flowers, fruit, herbs, grasses, shrubs, succulents, trees and vines, with indigenous favourites among them. Orders go by courier anywhere in South Africa, and delivery is included in every price. Collection can be arranged in Broederstroom, near Hartbeespoort and Brits. Email django.python.pro@gmail.com or WhatsApp 072 523 5515 with any question.'

const CATEGORY_INTROS: Record<string, string> = {
  flowers:
    'Flower seed packs, from Agapanthus and Romulea to Strelitzia and Tweedia.',
  flower:
    'Flower seed packs, from Agapanthus and Romulea to Strelitzia and Tweedia.',
  fruits: 'Fruit seed packs, including citron melon (makataan) and dragon fruit varieties.',
  fruit: 'Fruit seed packs, including citron melon (makataan) and dragon fruit varieties.',
  grass: 'Ornamental and indigenous grass seed, such as Andropogon (Oldman\'s Beard, Rietgras).',
  herbs: 'Herb seed packs for the kitchen garden, including sages like Salvia apiana.',
  herb: 'Herb seed packs for the kitchen garden, including sages like Salvia apiana.',
  shrubs: 'Shrub seed packs for hedges, borders and structure, such as Rockspray Cotoneaster.',
  shrub: 'Shrub seed packs for hedges, borders and structure, such as Rockspray Cotoneaster.',
  succulents:
    'Succulent seed packs, including aloes such as Aloe jibisana and Tiger\'s Jaw (Faucaria).',
  succulent:
    'Succulent seed packs, including aloes such as Aloe jibisana and Tiger\'s Jaw (Faucaria).',
  trees: 'Tree seed packs for shade, screening and feature planting.',
  tree: 'Tree seed packs for shade, screening and feature planting.',
  vines: 'Climber seed packs, such as Climbing Flame Pea, for fences, trellises and pergolas.',
  vine: 'Climber seed packs, such as Climbing Flame Pea, for fences, trellises and pergolas.',
}

export function categoryIntroCopy(categoryName: string, slug?: string): string | null {
  const fromSlug = slug?.trim().toLowerCase()
  if (fromSlug && CATEGORY_INTROS[fromSlug]) return CATEGORY_INTROS[fromSlug]
  const fromName = categoryName.trim().toLowerCase()
  return CATEGORY_INTROS[fromName] ?? null
}

export const DELIVERY_FAQ_ITEMS = [
  {
    question: 'Do you deliver nationwide?',
    answer: 'Yes. We send seed orders by courier anywhere in South Africa.',
  },
  {
    question: 'Is delivery included in the price?',
    answer: 'Yes. Courier delivery is included in the price shown on each seed pack.',
  },
  {
    question: 'Can I collect my order?',
    answer: `Yes. Collection can be arranged from 6 Paddle Power Rd, Broederstroom, Brits, North West. WhatsApp ${STOREFRONT_CONTACT.phoneDisplay} to arrange a time.`,
  },
  {
    question: 'How do I pay?',
    answer: 'Checkout is handled securely online.',
  },
  {
    question: 'How do I get help with an order?',
    answer: `Email ${STOREFRONT_CONTACT.email} or WhatsApp ${STOREFRONT_CONTACT.phoneDisplay}.`,
  },
] as const

export const SITE_SEO = {
  title: 'Seeds | Flower, Vegetable, Herb & Indigenous Seed Packs Delivered in South Africa',
  description:
    'Buy seed packs for flowers, fruit, herbs, grasses, shrubs, succulents, trees and vines, including indigenous South African favourites like Agapanthus and Strelitzia. Courier delivery nationwide, delivery included in the price.',
  openGraph: {
    title: 'Seeds | Seed Packs for South African Gardens',
    description:
      'Flower, fruit, herb, succulent, tree and indigenous seed packs, delivered by courier across South Africa with delivery included in the price.',
    type: 'website' as const,
    locale: 'en_ZA',
  },
} as const