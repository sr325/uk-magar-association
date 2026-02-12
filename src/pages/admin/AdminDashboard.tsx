import { useEffect, useState } from 'react'
import { Calendar, Users, UserCheck, Newspaper, Bell, Image, BookOpen, Shirt } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { Card, CardContent } from '../../components/ui/Card'
import { Skeleton } from '../../components/ui/Spinner'

interface StatCard {
  label: string
  table: string
  icon: typeof Calendar
  color: string
}

const stats: StatCard[] = [
  { label: 'Events', table: 'events', icon: Calendar, color: 'bg-blue-500' },
  { label: 'Committee', table: 'committee_members', icon: Users, color: 'bg-green-500' },
  { label: 'Executive', table: 'executive_members', icon: UserCheck, color: 'bg-purple-500' },
  { label: 'News', table: 'news', icon: Newspaper, color: 'bg-orange-500' },
  { label: 'Notifications', table: 'notifications', icon: Bell, color: 'bg-yellow-500' },
  { label: 'Slideshow', table: 'slideshow_images', icon: Image, color: 'bg-pink-500' },
  { label: 'Language', table: 'language_resources', icon: BookOpen, color: 'bg-teal-500' },
  { label: 'Clothing', table: 'clothing_guides', icon: Shirt, color: 'bg-indigo-500' },
]

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCounts() {
      const results: Record<string, number> = {}
      await Promise.all(
        stats.map(async (stat) => {
          const { count } = await supabase
            .from(stat.table)
            .select('*', { count: 'exact', head: true })
          results[stat.table] = count || 0
        })
      )
      setCounts(results)
      setLoading(false)
    }
    fetchCounts()
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.table}>
            <CardContent className="flex items-center gap-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center shrink-0`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                {loading ? (
                  <Skeleton className="h-8 w-12 mb-1" />
                ) : (
                  <p className="text-2xl font-bold text-gray-900">{counts[stat.table] ?? 0}</p>
                )}
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
