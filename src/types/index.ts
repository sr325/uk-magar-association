export interface SlideshowImage {
  id: string
  title: string
  image_url: string
  description: string | null
  display_order: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  end_date: string | null
  location: string
  location_details: string | null
  image_url: string | null
  gallery_urls: string[]
  cost: number | null
  is_featured: boolean
  created_at: string
  updated_at: string
}

export interface News {
  id: string
  title: string
  content: string
  excerpt: string | null
  image_url: string | null
  author: string | null
  is_published: boolean
  published_at: string
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'info' | 'warning' | 'success' | 'error'
  is_active: boolean
  starts_at: string
  expires_at: string | null
  created_at: string
  updated_at: string
}

export interface CommitteeMember {
  id: string
  name: string
  role: string
  position: string | null
  image_url: string | null
  bio: string | null
  email: string | null
  phone: string | null
  display_order: number
  is_active: boolean
  category: string | null
  year: number | null
  created_at: string
  updated_at: string
}

export interface ExecutiveMember {
  id: string
  name: string
  role: string
  position: string | null
  image_url: string | null
  bio: string | null
  email: string | null
  phone: string | null
  display_order: number
  is_active: boolean
  category: string | null
  year: number | null
  created_at: string
  updated_at: string
}

export interface HistorySection {
  id: string
  title: string
  content: string
  image_url: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface MembershipInfo {
  id: string
  title: string
  content: string
  benefits: string[] | null
  fee_details: string | null
  contact_email: string | null
  contact_phone: string | null
  created_at: string
  updated_at: string
}

export interface ContactInfo {
  id: string
  address: string | null
  email: string | null
  phone: string | null
  facebook_url: string | null
  twitter_url: string | null
  youtube_url: string | null
  instagram_url: string | null
  map_embed_url: string | null
  created_at: string
  updated_at: string
}

export interface LanguageResource {
  id: string
  category: string
  english_word: string
  magar_word: string
  pronunciation: string | null
  audio_url: string | null
  display_order: number
  created_at: string
  updated_at: string
}

export interface ClothingStep {
  step: number
  title: string
  description: string
  image_url: string | null
}

export interface ClothingGuide {
  id: string
  title: string
  gender: 'men' | 'women'
  description: string | null
  image_url: string | null
  steps: ClothingStep[]
  display_order: number
  created_at: string
  updated_at: string
}

export interface Translation {
  id: string
  key: string
  en: string
  np: string
  created_at: string
  updated_at: string
}

export interface SiteSetting {
  id: string
  key: string
  value: string
  created_at: string
  updated_at: string
}

export type Language = 'en' | 'np'
