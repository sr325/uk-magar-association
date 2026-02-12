import { useEffect, useState } from 'react'
import { Quote } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { getImageUrl, cn } from '../../lib/utils'
import { CardSkeleton } from '../../components/ui/Spinner'
import { PRESIDENT_MESSAGE } from '../../data/staticContent'
import type { CommitteeMember, ExecutiveMember } from '../../types'

type CategoryFilter = 'all' | 'executive' | 'women' | 'youth'

export default function LeadershipPage() {
  const [committee, setCommittee] = useState<CommitteeMember[]>([])
  const [executive, setExecutive] = useState<ExecutiveMember[]>([])
  const [loading, setLoading] = useState(true)
  const [yearFilter, setYearFilter] = useState<string>('current')
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all')

  useEffect(() => {
    async function fetch() {
      const [cRes, eRes] = await Promise.all([
        supabase.from('committee_members').select('*').eq('is_active', true).order('display_order'),
        supabase.from('executive_members').select('*').eq('is_active', true).order('display_order'),
      ])
      setCommittee(cRes.data || [])
      setExecutive(eRes.data || [])
      setLoading(false)
    }
    fetch()
  }, [])

  const categories: { value: CategoryFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'executive', label: 'Executive' },
    { value: 'women', label: 'Women' },
    { value: 'youth', label: 'Youth' },
  ]

  const filterByCategory = (members: (CommitteeMember | ExecutiveMember)[]) => {
    if (categoryFilter === 'all') return members
    return members.filter((m) => m.category === categoryFilter)
  }

  const filterByYear = (members: (CommitteeMember | ExecutiveMember)[]) => {
    if (yearFilter === 'current') return members
    const y = parseInt(yearFilter)
    return members.filter((m) => m.year === y)
  }

  const filteredCommittee = filterByYear(filterByCategory(committee))
  const filteredExecutive = filterByYear(filterByCategory(executive))

  const groupByCategory = (members: (CommitteeMember | ExecutiveMember)[]) => {
    const groups: Record<string, (CommitteeMember | ExecutiveMember)[]> = {}
    members.forEach((m) => {
      const cat = m.category || 'executive'
      if (!groups[cat]) groups[cat] = []
      groups[cat].push(m)
    })
    return groups
  }

  const categoryLabels: Record<string, string> = {
    executive: 'Executive Committee',
    women: 'Women Committee',
    youth: 'Youth Committee',
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* President Message */}
      <section className="mb-10">
        <div className="bg-gray-800 text-white rounded-2xl p-8 sm:p-12">
          <Quote className="w-10 h-10 text-gray-500 mb-4" />
          <p className="text-lg italic text-gray-300 leading-relaxed mb-8">
            {PRESIDENT_MESSAGE.quote}
          </p>
          <div>
            <p className="font-bold text-white">{PRESIDENT_MESSAGE.name}</p>
            <p className="text-gray-400 text-sm">{PRESIDENT_MESSAGE.title}</p>
            <p className="text-gray-500 text-xs mt-1">{PRESIDENT_MESSAGE.date}</p>
          </div>
        </div>
      </section>

      {/* Filter Controls */}
      <section className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Filter by Year:</label>
            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white"
            >
              <option value="current">Current Members</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
              <option value="2023">2023</option>
              <option value="2022">2022</option>
              <option value="2021">2021</option>
              <option value="2020">2020</option>
            </select>
          </div>
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategoryFilter(cat.value)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                  categoryFilter === cat.value
                    ? 'bg-gray-800 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Members */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <>
          {categoryFilter === 'all' ? (
            // Show grouped by category
            Object.entries(groupByCategory([...filteredCommittee, ...filteredExecutive])).map(
              ([cat, members]) => (
                <div key={cat} className="mb-10">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    {categoryLabels[cat] || cat}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {members.map((m) => (
                      <MemberCard key={m.id} member={m} />
                    ))}
                  </div>
                </div>
              )
            )
          ) : (
            // Show flat filtered list
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {categoryLabels[categoryFilter] || categoryFilter}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...filteredCommittee, ...filteredExecutive].map((m) => (
                  <MemberCard key={m.id} member={m} />
                ))}
              </div>
            </div>
          )}

          {filteredCommittee.length === 0 && filteredExecutive.length === 0 && (
            <p className="text-gray-500 text-center py-12">No leadership members found.</p>
          )}
        </>
      )}
    </div>
  )
}

function MemberCard({ member }: { member: CommitteeMember | ExecutiveMember }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
      <div className="aspect-square bg-gray-100">
        <img
          src={getImageUrl(member.image_url)}
          alt={member.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <h3 className="font-bold text-gray-900">{member.name}</h3>
        <p className="text-sm text-gray-500 mb-2">{member.role}</p>
        {member.bio && <p className="text-sm text-gray-600 mb-3">{member.bio}</p>}
        {member.year && (
          <span className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
            Year: {member.year}
          </span>
        )}
      </div>
    </div>
  )
}
