export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...options,
  })
}

export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date
  return d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '...'
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function getImageUrl(path: string | null | undefined): string {
  if (!path) return 'https://placehold.co/400x300/E5E7EB/9CA3AF?text=No+Image'
  if (path.startsWith('http')) return path
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  return `${supabaseUrl}/storage/v1/object/public/images/${path}`
}

export function paginate<T>(items: T[], page: number, perPage: number): { data: T[]; totalPages: number } {
  const totalPages = Math.ceil(items.length / perPage)
  const data = items.slice((page - 1) * perPage, page * perPage)
  return { data, totalPages }
}
