import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { Calendar, MapPin, Clock, ArrowLeft, Share2, PoundSterling } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatDate, getImageUrl } from '../../lib/utils'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import { Modal } from '../../components/ui/Modal'
import type { Event } from '../../types'

export default function EventDetailPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [lightboxImage, setLightboxImage] = useState<string | null>(null)

  useEffect(() => {
    async function fetchEvent() {
      const { data } = await supabase.from('events').select('*').eq('id', id).single()
      setEvent(data)
      setLoading(false)
    }
    if (id) fetchEvent()
  }, [id])

  if (loading) return <PageSpinner />

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Event not found</h1>
        <Link to="/events"><Button variant="ghost">{t('common.back')}</Button></Link>
      </div>
    )
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: event.title, url: window.location.href })
    } else {
      await navigator.clipboard.writeText(window.location.href)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/events" className="inline-flex items-center gap-1 text-gray-600 hover:text-primary mb-6 text-sm">
        <ArrowLeft className="w-4 h-4" /> {t('common.back')}
      </Link>

      {event.image_url && (
        <div className="flex justify-center mb-6">
          <button onClick={() => setLightboxImage(event.image_url)} className="overflow-hidden rounded-xl cursor-pointer shadow-lg max-w-sm">
            <img
              src={getImageUrl(event.image_url)}
              alt={event.title}
              className="w-full hover:scale-105 transition-transform duration-300"
            />
          </button>
        </div>
      )}

      <div className="flex items-start justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{event.title}</h1>
        <button onClick={handleShare} className="p-2 rounded-lg hover:bg-gray-100 shrink-0" title="Share">
          <Share2 className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div className="flex flex-wrap gap-4 mb-8 text-gray-600">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <span>{formatDate(event.date)}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary" />
          <span>
            {new Date(event.date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
            {event.end_date && ` - ${new Date(event.end_date).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <PoundSterling className="w-5 h-5 text-primary" />
          <span>{event.cost != null ? `£${Number(event.cost).toFixed(2)}` : 'Free'}</span>
        </div>
      </div>

      <div className="prose max-w-none text-gray-700 whitespace-pre-wrap mb-8">
        {event.description}
      </div>

      {/* Location Details */}
      {event.location_details && (
        <div className="mb-8 bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" /> Location Details
          </h2>
          <p className="text-gray-700 whitespace-pre-wrap">{event.location_details}</p>
        </div>
      )}

      {/* Gallery */}
      {event.gallery_urls && event.gallery_urls.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Gallery</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {event.gallery_urls.map((url, i) => (
              <button
                key={i}
                onClick={() => setLightboxImage(url)}
                className="aspect-square overflow-hidden rounded-lg"
              >
                <img src={getImageUrl(url)} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform" />
              </button>
            ))}
          </div>
        </div>
      )}

      <Modal isOpen={!!lightboxImage} onClose={() => setLightboxImage(null)} size="xl">
        {lightboxImage && (
          <img src={getImageUrl(lightboxImage)} alt="Gallery" className="w-full rounded-lg" />
        )}
      </Modal>
    </div>
  )
}
