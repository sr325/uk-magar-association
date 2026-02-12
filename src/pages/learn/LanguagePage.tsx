import { useEffect, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { PageSpinner } from '../../components/ui/Spinner'
import type { LanguageResource } from '../../types'

export default function LanguagePage() {
  const { t } = useTranslation()
  const [resources, setResources] = useState<LanguageResource[]>([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('language_resources').select('*').order('display_order')
      setResources(data || [])
      if (data && data.length > 0) {
        const categories = [...new Set(data.map((r) => r.category))]
        setActiveCategory(categories[0])
      }
      setLoading(false)
    }
    fetch()
  }, [])

  if (loading) return <PageSpinner />

  const categories = [...new Set(resources.map((r) => r.category))]
  const filtered = activeCategory ? resources.filter((r) => r.category === activeCategory) : resources

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-4">{t('learn.language_title')}</h1>
      <p className="text-gray-600 mb-8">Learn common words and phrases used in the Magar community.</p>

      {resources.length > 0 ? (
        <>
          {/* Category tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === cat ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Word list */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 font-semibold text-sm text-gray-700 border-b border-gray-200">
              <span>English</span>
              <span>Magar</span>
              <span>Pronunciation</span>
            </div>
            {filtered.map((r) => (
              <div key={r.id} className="grid grid-cols-3 gap-4 p-4 border-b border-gray-100 last:border-0 items-center hover:bg-gray-50 transition-colors">
                <span className="text-gray-900 font-medium">{r.english_word}</span>
                <span className="text-primary font-medium">{r.magar_word}</span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500 text-sm">{r.pronunciation || '-'}</span>
                  {r.audio_url && (
                    <button
                      onClick={() => new Audio(r.audio_url!).play()}
                      className="p-1 rounded hover:bg-gray-200 transition-colors"
                    >
                      <Volume2 className="w-4 h-4 text-gray-400" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <p className="text-gray-500 text-center py-12">{t('common.no_data')}</p>
      )}
    </div>
  )
}
