import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { PageSpinner } from '../../components/ui/Spinner'
import { MEMBERSHIP_YEARLY_FIGURES } from '../../data/staticContent'
import type { MembershipInfo } from '../../types'

export default function MembershipPage() {
  const [info, setInfo] = useState<MembershipInfo | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('membership_info').select('*').limit(1).single()
      setInfo(data)
      setLoading(false)
    }
    fetch()
  }, [])

  if (loading) return <PageSpinner />

  return (
    <div>
      {/* Dark Hero Section */}
      <section className="bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {info ? (
            <p className="text-gray-300 leading-relaxed max-w-4xl">{info.content}</p>
          ) : (
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              The UK Magar Association welcomes all members of the Magar community and supporters who wish to join our organization. Membership provides access to all association events, programs, and support services.
            </p>
          )}
        </div>
      </section>

      {/* Members Heading */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-primary mb-1">MEMBERS:</h2>
        <div className="w-20 h-1 bg-primary mb-8" />

        {/* Membership Figures Table */}
        <div className="overflow-x-auto">
          <table className="w-full max-w-lg">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-900 uppercase">
                  Year Figures
                </th>
                <th className="text-left py-3 px-4 text-sm font-bold text-gray-900 uppercase">
                  Members
                </th>
              </tr>
            </thead>
            <tbody>
              {MEMBERSHIP_YEARLY_FIGURES.map((row, i) => (
                <tr
                  key={row.year}
                  className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                >
                  <td className="py-3 px-4 text-sm text-gray-700">{row.year}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{row.members} members</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
