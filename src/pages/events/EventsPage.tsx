import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { Calendar, MapPin } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatDate, getImageUrl } from '../../lib/utils'
import { Card, CardImage, CardContent } from '../../components/ui/Card'
import { Pagination } from '../../components/shared/Pagination'
import { CardSkeleton } from '../../components/ui/Spinner'
import type { Event } from '../../types'

const PER_PAGE = 10

export default function EventsPage() {
  const { t } = useTranslation()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    async function fetchEvents() {
      setLoading(true)
      const from = (page - 1) * PER_PAGE
      const to = from + PER_PAGE - 1

      const { data, count } = await supabase
        .from('events')
        .select('*', { count: 'exact' })
        .order('date', { ascending: false })
        .range(from, to)

      setEvents(data || [])
      setTotal(count || 0)
      setLoading(false)
    }
    fetchEvents()
  }, [page])

  const totalPages = Math.ceil(total / PER_PAGE)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('events.title')}</h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : events.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
              <Link key={event.id} to={`/events/${event.id}`}>
                <Card hover className="flex flex-col sm:flex-row h-full">
                  <CardImage src={getImageUrl(event.image_url)} alt={event.title} className="sm:w-48 h-48 sm:h-auto shrink-0" />
                  <CardContent className="flex-1">
                    {event.is_featured && (
                      <span className="inline-block px-2 py-0.5 bg-gold/10 text-gold text-xs font-medium rounded mb-2">
                        Featured
                      </span>
                    )}
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{event.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                      <Calendar className="w-4 h-4 shrink-0" />
                      {formatDate(event.date)}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <MapPin className="w-4 h-4 shrink-0" />
                      {event.location}
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <p className="text-gray-500 text-center py-12">{t('events.no_events')}</p>
      )}
    </div>
  )
}
