import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import { Button } from '../../components/ui/Button'
import { PageSpinner } from '../../components/ui/Spinner'
import toast from 'react-hot-toast'
import type { ContactInfo } from '../../types'

export default function AdminContact() {
  const [info, setInfo] = useState<ContactInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    address: '', email: '', phone: '', facebook_url: '', twitter_url: '', youtube_url: '', instagram_url: '', map_embed_url: '',
  })

  useEffect(() => {
    async function fetch() {
      const { data } = await supabase.from('contact_info').select('*').limit(1).single()
      if (data) {
        setInfo(data)
        setForm({
          address: data.address || '',
          email: data.email || '',
          phone: data.phone || '',
          facebook_url: data.facebook_url || '',
          twitter_url: data.twitter_url || '',
          youtube_url: data.youtube_url || '',
          instagram_url: data.instagram_url || '',
          map_embed_url: data.map_embed_url || '',
        })
      }
      setLoading(false)
    }
    fetch()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    const payload = Object.fromEntries(
      Object.entries(form).map(([k, v]) => [k, v || null])
    )

    let error
    if (info) {
      ({ error } = await supabase.from('contact_info').update(payload).eq('id', info.id))
    } else {
      ({ error } = await supabase.from('contact_info').insert(payload))
    }

    setSaving(false)
    if (error) toast.error(error.message)
    else toast.success('Saved successfully')
  }

  if (loading) return <PageSpinner />

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Contact Info</h1>
      <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Address</label><textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input type="text" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        </div>
        <h3 className="font-medium text-gray-900 pt-2">Social Media</h3>
        <div className="grid grid-cols-2 gap-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Facebook URL</label><input type="url" value={form.facebook_url} onChange={(e) => setForm({ ...form, facebook_url: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Twitter URL</label><input type="url" value={form.twitter_url} onChange={(e) => setForm({ ...form, twitter_url: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">YouTube URL</label><input type="url" value={form.youtube_url} onChange={(e) => setForm({ ...form, youtube_url: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Instagram URL</label><input type="url" value={form.instagram_url} onChange={(e) => setForm({ ...form, instagram_url: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
        </div>
        <div><label className="block text-sm font-medium text-gray-700 mb-1">Map Embed URL</label><input type="url" value={form.map_embed_url} onChange={(e) => setForm({ ...form, map_embed_url: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="Google Maps embed URL" /></div>
        <div className="pt-2"><Button type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</Button></div>
      </form>
    </div>
  )
}
