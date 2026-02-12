import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { getImageUrl } from '../../lib/utils'
import { PageSpinner } from '../../components/ui/Spinner'
import type { HistorySection } from '../../types'

export default function HistoryPage() {
  const { t } = useTranslation()
  const [sections, setSections] = useState<HistorySection[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('history_sections').select('*').order('display_order')
      setSections(data || [])
      setLoading(false)
    }
    fetch()
  }, [])

  if (loading) return <PageSpinner />

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('about.history_title')}</h1>

      {sections.length > 0 ? (
        <div className="space-y-12">
          {sections.map((section, i) => (
            <div key={section.id} className={`flex flex-col ${i % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-6 items-start`}>
              {section.image_url && (
                <div className="w-full md:w-1/3 shrink-0">
                  <img
                    src={getImageUrl(section.image_url)}
                    alt={section.title}
                    className="w-full rounded-xl object-cover"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">{section.title}</h2>
                <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{section.content}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-12">{t('common.no_data')}</p>
      )}
    </div>
  )
}
