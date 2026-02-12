import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import toast from 'react-hot-toast'
import type { MembershipInfo } from '../../types'

export default function AdminMembership() {
  const [info, setInfo] = useState<MembershipInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', benefits: '', fee_details: '', contact_email: '', contact_phone: '' })

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('membership_info').select('*').limit(1).single()
      if (data) {
        setInfo(data)
        setForm({
          title: data.title,
          content: data.content,
          benefits: data.benefits?.join('\n') || '',
          fee_details: data.fee_details || '',
          contact_email: data.contact_email || '',
          contact_phone: data.contact_phone || '',
        })
      }
      setLoading(false)
    }
    fetch()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const payload = {
      title: form.title,
      content: form.content,
      benefits: form.benefits.split('\n').filter(Boolean),
      fee_details: form.fee_details || null,
      contact_email: form.contact_email || null,
      contact_phone: form.contact_phone || null,
    }

    let error
    if (info) {
      ({ error } = await supabase.from('membership_info').update(payload).eq('id', info.id))
    } else {
      ({ error } = await supabase.from('membership_info').insert(payload))
    }

    setSaving(false)
    if (error) toast.error(error.message)
    else toast.success('Saved successfully')
  }

  if (loading) return <PageSpinner />

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Membership Info</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label><input type="text" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label><textarea rows={4} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Benefits (one per line)</label><textarea rows={4} value={form.benefits} onChange={(e) => setForm({ ...form, benefits: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Fee Details</label><input type="text" value={form.fee_details} onChange={(e) => setForm({ ...form, fee_details: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Contact Email</label><input type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Contact Phone</label><input type="text" value={form.contact_phone} onChange={(e) => setForm({ ...form, contact_phone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        </div>
        <div className="pt-2"><Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button></div>
      </form>
    </div>
  )
}
