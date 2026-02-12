import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { getImageUrl } from '../../lib/utils'
import { PageSpinner } from '../../components/ui/Spinner'
import { Card, CardContent } from '../../components/ui/Card'
import type { ClothingGuide } from '../../types'

export default function ClothesPage() {
  const { t } = useTranslation()
  const [guides, setGuides] = useState<ClothingGuide[]>([])
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState<'men' | 'women'>('men')

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('clothing_guides').select('*').order('display_order')
      setGuides(data || [])
      setLoading(false)
    }
    fetch()
  }, [])

  if (loading) return <PageSpinner />

  const filtered = guides.filter((g) => g.gender === tab)

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('learn.clothes_title')}</h1>
      <p className="text-gray-600 mb-8">Explore traditional Magar clothing with step-by-step guides.</p>

      {/* Gender tabs */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => setTab('men')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
            tab === 'men' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Men
        </button>
        <button
          onClick={() => setTab('women')}
          className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
            tab === 'women' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Women
        </button>
      </div>

      {filtered.length > 0 ? (
        <div className="space-y-10">
          {filtered.map((guide) => (
            <div key={guide.id}>
              <div className="flex flex-col sm:flex-row gap-6 mb-6">
                {guide.image_url && (
                  <img
                    src={getImageUrl(guide.image_url)}
                    alt={guide.title}
                    className="w-full sm:w-48 h-48 object-cover rounded-xl"
                    loading="lazy"
                  />
                )}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{guide.title}</h2>
                  {guide.description && <p className="text-gray-600">{guide.description}</p>}
                </div>
              </div>

              {/* Steps */}
              <div className="space-y-4">
                {guide.steps.map((step) => (
                  <Card key={step.step}>
                    <CardContent className="flex gap-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-primary font-bold">{step.step}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{step.title}</h3>
                        <p className="text-gray-600 text-sm">{step.description}</p>
                        {step.image_url && (
                          <img
                            src={getImageUrl(step.image_url)}
                            alt={step.title}
                            className="mt-3 rounded-lg max-h-48 object-cover"
                            loading="lazy"
                          />
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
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
