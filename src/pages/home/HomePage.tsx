import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Star, Heart, ChevronLeft, ChevronRight, Users, Music, GraduationCap, HeartHandshake } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatDate, getImageUrl } from '../../lib/utils'
import { Card, CardImage, CardContent } from '../../components/ui/Card'
import { CardSkeleton } from '../../components/ui/Spinner'
import { Button } from '../../components/ui/Button'
import { COMMUNITY_INTRO, VOLUNTEERING_ACTIVITIES } from '../../data/staticContent'
import type { Event, SlideshowImage } from '../../types'
import navbarBanner from '../../assets/navbar-bg.png'

const volunteerIcons = {
  Users,
  Music,
  GraduationCap,
  HeartHandshake,
} as const

function ImageCarousel({ images }: { images: SlideshowImage[] }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [images.length])

  if (images.length === 0) return null

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length)
  const next = () => setCurrent((c) => (c + 1) % images.length)

  return (
    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden rounded-2xl">
      {images.map((img, i) => (
        <div
          key={img.id}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === current ? 1 : 0 }}
        >
          <img
            src={getImageUrl(img.image_url)}
            alt={img.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
      ))}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-colors z-10"
      >
        <ChevronLeft className="w-5 h-5 text-gray-800" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 transition-colors z-10"
      >
        <ChevronRight className="w-5 h-5 text-gray-800" />
      </button>
      <div className="absolute bottom-6 left-0 right-0 text-center">
        <div className="flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-colors ${
                i === current ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const { t } = useTranslation()
  const [slides, setSlides] = useState<SlideshowImage[]>([])
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [slidesRes, eventsRes] = await Promise.all([
          supabase.from('slideshow_images').select('*').eq('is_active', true).order('display_order'),
          supabase.from('events').select('*').order('date', { ascending: false }).limit(3),
        ])
        setSlides(slidesRes.data || [])
        setEvents(eventsRes.data || [])
      } catch {
        // Graceful empty state
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div>
      {/* About Our Community Hero Card */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-gray-800 text-white rounded-2xl overflow-hidden">
          <img src={navbarBanner} alt="UK Magar Association Wembley Middlesex Branch" className="w-full" />
          <div className="p-8 sm:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">{t('home.about_title')}</h2>
          {COMMUNITY_INTRO.map((para, i) => (
            <p key={i} className="text-gray-300 mb-4 leading-relaxed">{para}</p>
          ))}
          <div className="flex flex-wrap gap-4 mt-6">
            <Link to="/about">
              <Button variant="outline" size="lg">
                {t('home.learn_more')} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/about/membership">
              <Button variant="dark" size="lg">
                <Star className="w-4 h-4 mr-2" />
                {t('home.become_member')}
              </Button>
            </Link>
          </div>
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {loading ? (
          <div className="h-[400px] bg-gray-200 animate-pulse rounded-2xl" />
        ) : slides.length > 0 ? (
          <ImageCarousel images={slides} />
        ) : (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-2xl py-20 text-center">
            <h2 className="text-3xl font-bold mb-4">{t('home.welcome')}</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">{t('home.subtitle')}</p>
          </div>
        )}
      </section>

      {/* Recent Events */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">{t('home.recent_events')}</h2>
          <Link to="/events" className="text-primary hover:text-primary-light font-medium text-sm flex items-center gap-1">
            {t('home.view_all_events')} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
          </div>
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((event) => (
              <Link key={event.id} to={`/events/${event.id}`}>
                <Card hover>
                  <CardImage src={getImageUrl(event.image_url)} alt={event.title} className="h-80" />
                  <CardContent>
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="inline-block text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {formatDate(event.date, { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' })}
                      </span>
                      <span className="inline-block text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded">
                        {event.cost != null ? `£${Number(event.cost).toFixed(2)}` : 'Free'}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{event.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">{t('events.no_events')}</p>
        )}
      </section>

      {/* Volunteering Activities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('home.volunteering')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {VOLUNTEERING_ACTIVITIES.map((activity) => {
            const IconComponent = volunteerIcons[activity.icon]
            return (
              <div key={activity.title} className="bg-white border border-gray-200 rounded-xl p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center shrink-0">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{activity.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{activity.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Get Involved CTA */}
      <section className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold mb-4">{t('home.get_involved')}</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Join our community of volunteers and make a difference. Whether you can spare a few hours or want to take on a regular role, we have opportunities for everyone.
          </p>
          <Button variant="dark" size="lg" className="bg-gray-700 hover:bg-gray-600">
            <Heart className="w-4 h-4 mr-2" />
            {t('home.volunteer_with_us')}
          </Button>
        </div>
      </section>
    </div>
  )
}
