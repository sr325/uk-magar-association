import { useEffect, useState } from 'react'
import { MapPin, Mail, Phone, Facebook, Twitter, Youtube, Instagram } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { PageSpinner } from '../../components/ui/Spinner'
import type { ContactInfo } from '../../types'

export default function ContactPage() {
  const { t } = useTranslation()
  const [contact, setContact] = useState<ContactInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('contact_info').select('*').limit(1).single()
      setContact(data)
      setLoading(false)
    }
    fetch()
  }, [])

  if (loading) return <PageSpinner />

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('about.contact_title')}</h1>

      {contact ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Get in Touch</h2>

            {contact.address && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Address</p>
                  <p className="text-gray-600">{contact.address}</p>
                </div>
              </div>
            )}

            {contact.email && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Email</p>
                  <a href={`mailto:${contact.email}`} className="text-primary hover:underline">{contact.email}</a>
                </div>
              </div>
            )}

            {contact.phone && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 text-sm">Phone</p>
                  <a href={`tel:${contact.phone}`} className="text-primary hover:underline">{contact.phone}</a>
                </div>
              </div>
            )}

            {/* Social Links */}
            <div>
              <p className="font-medium text-gray-900 text-sm mb-3">Follow Us</p>
              <div className="flex gap-3">
                {contact.facebook_url && (
                  <a href={contact.facebook_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {contact.twitter_url && (
                  <a href={contact.twitter_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-sky-100 rounded-lg flex items-center justify-center text-sky-600 hover:bg-sky-200 transition-colors">
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                {contact.youtube_url && (
                  <a href={contact.youtube_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center text-red-600 hover:bg-red-200 transition-colors">
                    <Youtube className="w-5 h-5" />
                  </a>
                )}
                {contact.instagram_url && (
                  <a href={contact.instagram_url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center text-pink-600 hover:bg-pink-200 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Our Location</h2>
            {contact.map_embed_url ? (
              <iframe
                src={contact.map_embed_url}
                className="w-full h-80 rounded-lg border-0"
                allowFullScreen
                loading="lazy"
                title="Map"
              />
            ) : (
              <div className="w-full h-80 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <MapPin className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">Map coming soon</p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <p className="text-gray-500 text-center py-12">{t('common.no_data')}</p>
      )}
    </div>
  )
}
