import { useEffect, useState } from 'react'
import { Bell, Info, AlertTriangle, CheckCircle, XCircle } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useTranslation } from '../../i18n/LanguageContext'
import { formatDate } from '../../lib/utils'
import { PageSpinner } from '../../components/ui/Spinner'
import type { Notification } from '../../types'

const typeConfig = {
  info: { icon: Info, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', iconColor: 'text-blue-500' },
  warning: { icon: AlertTriangle, bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', iconColor: 'text-yellow-500' },
  success: { icon: CheckCircle, bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', iconColor: 'text-green-500' },
  error: { icon: XCircle, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', iconColor: 'text-red-500' },
}

export default function NotificationsPage() {
  const { t } = useTranslation()
  const [active, setActive] = useState<Notification[]>([])
  const [past, setPast] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const [activeRes, pastRes] = await Promise.all([
        supabase.from('notifications').select('*').eq('is_active', true).order('created_at', { ascending: false }),
        supabase.from('notifications').select('*').eq('is_active', false).order('created_at', { ascending: false }).limit(20),
      ])
      setActive(activeRes.data || [])
      setPast(pastRes.data || [])
      setLoading(false)
    }
    fetch()
  }, [])

  if (loading) return <PageSpinner />

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Bell className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-gray-900">{t('notifications.title')}</h1>
      </div>

      {/* Active */}
      {active.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Active Notifications</h2>
          <div className="space-y-3">
            {active.map((n) => (
              <NotificationCard key={n.id} notification={n} />
            ))}
          </div>
        </div>
      )}

      {/* Past */}
      {past.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-500 mb-4">Past Notifications</h2>
          <div className="space-y-3 opacity-70">
            {past.map((n) => (
              <NotificationCard key={n.id} notification={n} />
            ))}
          </div>
        </div>
      )}

      {active.length === 0 && past.length === 0 && (
        <p className="text-gray-500 text-center py-12">{t('common.no_data')}</p>
      )}
    </div>
  )
}

function NotificationCard({ notification }: { notification: Notification }) {
  const config = typeConfig[notification.type] || typeConfig.info
  const Icon = config.icon

  return (
    <div className={`${config.bg} ${config.border} border rounded-xl p-4`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${config.iconColor}`} />
        <div className="flex-1 min-w-0">
          <h3 className={`font-semibold ${config.text}`}>{notification.title}</h3>
          <p className={`text-sm mt-1 ${config.text} opacity-80`}>{notification.message}</p>
          <div className="flex items-center gap-4 mt-2 text-xs opacity-60">
            <span>{formatDate(notification.starts_at)}</span>
            {notification.expires_at && <span>Expires: {formatDate(notification.expires_at)}</span>}
          </div>
        </div>
      </div>
    </div>
  )
}
