import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatDate, getImageUrl } from '../../lib/utils'
import { Card, CardImage, CardContent } from '../../components/ui/Card'
import { Pagination } from '../../components/shared/Pagination'
import { CardSkeleton } from '../../components/ui/Spinner'
import type { News } from '../../types'

const PER_PAGE = 10

export default function NewsPage() {
  const { t } = useTranslation()
  const [news, setNews] = useState<News[]>([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    async function fetchNews() {
      setLoading(true)
      const from = (page - 1) * PER_PAGE
      const to = from + PER_PAGE - 1

      const { data, count } = await supabase
        .from('news')
        .select('*', { count: 'exact' })
        .eq('is_published', true)
        .order('published_at', { ascending: false })
        .range(from, to)

      setNews(data || [])
      setTotal(count || 0)
      setLoading(false)
    }
    fetchNews()
  }, [page])

  const totalPages = Math.ceil(total / PER_PAGE)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{t('news.title')}</h1>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : news.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((article) => (
              <Link key={article.id} to={`/news/${article.id}`}>
                <Card hover className="h-full flex flex-col">
                  <CardImage src={getImageUrl(article.image_url)} alt={article.title} className="h-48" />
                  <CardContent className="flex-1 flex flex-col">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{article.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3 flex-1">{article.excerpt || article.content}</p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-400">{formatDate(article.published_at)}</span>
                      {article.author && <span className="text-xs text-gray-400">By {article.author}</span>}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      ) : (
        <p className="text-gray-500 text-center py-12">{t('common.no_data')}</p>
      )}
    </div>
  )
}
