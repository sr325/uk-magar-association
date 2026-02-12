import { useEffect, useState } from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import {
  ABOUT_INTRODUCTION,
  HISTORY_TIMELINE,
  FOUNDER_MEMBERS,
  FORMATION_DETAILS,
  VISION_TEXT,
  MISSION_TEXT,
  OBJECTIVES,
  GOALS,
  MEMBERSHIP_TIERS,
} from '../../data/staticContent'
import type { ContactInfo } from '../../types'

export default function AboutUsPage() {
  const { t } = useTranslation()
  const [contact, setContact] = useState<ContactInfo | null>(null)

  useEffect(() => {
    async function fetchContact() {
      const { data } = await supabase.from('contact_info').select('*').limit(1).single()
      setContact(data)
    }
    fetchContact()
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Introduction */}
      <section>
        <div className="bg-gray-800 text-white rounded-2xl p-8 sm:p-12">
          <h2 className="text-2xl font-bold mb-4">{t('about.introduction')}</h2>
          <p className="text-gray-300 italic leading-relaxed">{ABOUT_INTRODUCTION}</p>
        </div>
      </section>

      {/* Short History */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('about.short_history')}</h2>
        <div className="space-y-6">
          {HISTORY_TIMELINE.map((entry, i) => (
            <div key={entry.year} className="flex gap-4">
              <div className="w-16 h-16 bg-gray-800 text-white rounded-full flex items-center justify-center shrink-0">
                <span className="text-sm font-bold">{entry.year}</span>
              </div>
              <div className="pt-3">
                <p className="text-gray-700 leading-relaxed">{entry.text}</p>
                {i === 0 && (
                  <button className="mt-2 text-sm text-primary hover:underline font-medium">
                    Preview
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Document placeholder */}
      <section>
        <div className="bg-gray-100 rounded-xl p-8 text-center">
          <div className="w-full h-48 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
            <span className="text-gray-400 text-sm">Original Constitution Document</span>
          </div>
          <p className="text-sm text-gray-500">Historical document from the association's founding</p>
        </div>
      </section>

      {/* Founders */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Georgia, serif' }}>
          {t('about.founders')}
        </h2>
        <p className="text-gray-600 mb-6">First founders members were:</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {FOUNDER_MEMBERS.map((founder) => (
            <div key={founder.name} className="text-center">
              <div className="aspect-square bg-gray-200 rounded-xl mb-3 flex items-center justify-center">
                <span className="text-gray-400 text-3xl font-bold">{founder.name[0]}</span>
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">{founder.name}</h3>
              <p className="text-xs text-gray-500">{founder.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formation Details */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('about.formation')}</h2>
        {FORMATION_DETAILS.map((para, i) => (
          <p key={i} className="text-gray-700 leading-relaxed mb-4">{para}</p>
        ))}
      </section>

      {/* Vision + Mission */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-gray-800 text-white rounded-2xl p-8">
          <h2 className="text-xl font-bold mb-4">{t('about.vision')}</h2>
          <p className="text-gray-300 leading-relaxed">{VISION_TEXT}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-2xl p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">{t('about.mission')}</h2>
          <p className="text-gray-700 leading-relaxed">{MISSION_TEXT}</p>
        </div>
      </section>

      {/* Objectives */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('about.objectives')}</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {OBJECTIVES.map((obj, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-gray-800 font-bold text-lg shrink-0">{i + 1}.</span>
              <p className="text-gray-700">{obj}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Goals */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('about.goals')}</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {GOALS.map((goal, i) => (
            <div key={i} className="flex gap-3">
              <span className="text-gray-800 font-bold text-lg shrink-0">{i + 1}.</span>
              <p className="text-gray-700">{goal}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Membership Fees */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{t('about.membership_fees')}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {MEMBERSHIP_TIERS.map((tier) => (
            <div key={tier.name} className="bg-white border border-gray-200 rounded-xl p-6 text-center">
              <h3 className="font-bold text-gray-900 text-lg mb-2">{tier.name}</h3>
              <p className="text-3xl font-bold text-gray-900 mb-1">${tier.price}</p>
              <p className="text-xs text-gray-400 mb-4">per year</p>
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600">{tier.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Us */}
      <section>
        <div className="bg-gray-800 text-white rounded-2xl p-8 sm:p-12">
          <h2 className="text-2xl font-bold mb-6">{t('about.contact_title')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-gray-300 text-sm">{contact?.email || 'info@ukmagarassociation.org'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <p className="text-gray-300 text-sm">{contact?.phone || '+44 7700 900000'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <h3 className="font-semibold mb-1">Address</h3>
                <p className="text-gray-300 text-sm">{contact?.address || 'Community House, London, UK'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
