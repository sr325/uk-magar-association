import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router'
import { ArrowLeft, User, Calendar } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatDate, getImageUrl } from '../../lib/utils'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import type { News } from '../../types'

export default function NewsDetailPage() {
  const { id } = useParams()
  const { t } = useTranslation()
  const [article, setArticle] = useState<News | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('news').select('*').eq('id', id).single()
      setArticle(data)
      setLoading(false)
    }
    if (id) fetch()
  }, [id])

  if (loading) return <PageSpinner />

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Article not found</h1>
        <Link to="/news"><Button variant="ghost">{t('common.back')}</Button></Link>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/news" className="inline-flex items-center gap-1 text-gray-600 hover:text-primary mb-6 text-sm">
        <ArrowLeft className="w-4 h-4" /> {t('common.back')}
      </Link>

      {article.image_url && (
        <img
          src={getImageUrl(article.image_url)}
          alt={article.title}
          className="w-full h-64 sm:h-80 object-cover rounded-xl mb-6"
        />
      )}

      <h1 className="text-3xl font-bold text-gray-900 mb-4">{article.title}</h1>

      <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          {formatDate(article.published_at)}
        </div>
        {article.author && (
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {article.author}
          </div>
        )}
      </div>

      <div className="prose max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
        {article.content}
      </div>
    </div>
  )
}
