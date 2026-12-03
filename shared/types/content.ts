import type { Locale } from '#shared/routes'

export interface Asset {
  id: string
  kind: 'image' | 'video' | 'audio' | 'document'
  url: string
  width: number | null
  height: number | null
  alt: string | null
  focalPoint: { x: number; y: number } | null
  srcset: Record<string, string> | null
}

export type Link =
  | { type: 'path' | 'url'; url: string }
  | { type: 'record'; record: string; model: string; slug: string | null; title: string | null }

export interface HeroBlock {
  id: string
  type: 'hero'
  heading: string
  intro: string | null
  image: Asset | null
  buttonLabel: string | null
  buttonLink: Link | null
}

export interface TextBlock {
  id: string
  type: 'textBlock'
  body: string | null
}

export interface GalleryBlock {
  id: string
  type: 'galleryBlock'
  images: Asset[]
  caption: string | null
}

export interface QuoteBlock {
  id: string
  type: 'quote'
  text: string
  author: string | null
}

export type Section = HeroBlock | TextBlock | GalleryBlock | QuoteBlock

interface RecordBase {
  id: string
}

export interface Page extends RecordBase {
  title: string
  slug: string
  sections: Section[]
}

export interface Service extends RecordBase {
  name: string
  summary: string | null
  priceFrom: number | null
  color: string | null
}

export interface TeamMember extends RecordBase {
  name: string
  role: string | null
  portrait: Asset | null
}

export interface Client extends RecordBase {
  name: string
}

/** A project as `include=client,services,team` serves it. */
export interface Project extends RecordBase {
  title: string
  slug: string
  summary: string | null
  description: string | null
  cover: Asset | null
  gallery: Asset[]
  client: Client | null
  year: number | null
  featured: boolean | null
  services: Service[]
  team: TeamMember[]
  brandColor: string | null
  liveUrl: string | null
}

/** A post as `include=author` serves it. */
export interface Post extends RecordBase {
  title: string
  slug: string
  publishedOn: string | null
  author: TeamMember | null
  tags: string[]
  excerpt: string | null
  body: string | null
  cover: Asset | null
}

export interface SiteSettings extends RecordBase {
  siteName: string
  tagline: string | null
  homePage: string | null
  contactEmail: string | null
  address: string | null
}

export interface RecordList<T> {
  data: T[]
}

export interface SingleRecord<T> {
  data: T
}

export interface ContentQuery {
  locale: Locale
  include?: string
  limit?: number
  slug?: string
}
