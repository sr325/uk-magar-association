import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import { ImageUpload } from '../../components/shared/ImageUpload'
import { formatDate } from '../../lib/utils'
import type { Event } from '../../types'

export default function AdminEvents() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<Event>({ table: 'events', orderBy: 'date' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Event | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Event | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '', description: '', date: '', end_date: '', location: '', location_details: '', image_url: null as string | null, cost: 20, is_featured: false,
  })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', description: '', date: '', end_date: '', location: '', location_details: '', image_url: null, cost: 20, is_featured: false })
    setModalOpen(true)
  }

  const openEdit = (event: Event) => {
    setEditing(event)
    setForm({
      title: event.title,
      description: event.description,
      date: event.date.slice(0, 16),
      end_date: event.end_date?.slice(0, 16) || '',
      location: event.location,
      location_details: event.location_details || '',
      image_url: event.image_url,
      cost: event.cost ?? 20,
      is_featured: event.is_featured,
    })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.description || !form.date || !form.location) return

    setSaving(true)
    const payload = {
      title: form.title,
      description: form.description,
      date: form.date,
      end_date: form.end_date || null,
      location: form.location,
      location_details: form.location_details || null,
      image_url: form.image_url,
      cost: form.cost,
      is_featured: form.is_featured,
    }

    const success = editing
      ? await updateItem(editing.id, payload)
      : await createItem(payload as any)

    setSaving(false)
    if (success) setModalOpen(false)
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    await deleteItem(deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Events</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Event</Button>
      </div>

      <DataTable
        loading={loading}
        data={items}
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Date', accessor: (e) => formatDate(e.date) },
          { header: 'Location', accessor: 'location' },
          { header: 'Cost', accessor: (e) => e.cost != null ? `£${Number(e.cost).toFixed(2)}` : 'Free' },
          { header: 'Featured', accessor: (e) => e.is_featured ? 'Yes' : 'No' },
        ]}
        onEdit={openEdit}
        onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Event' : 'Create Event'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea required rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
              <input type="datetime-local" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <input type="datetime-local" value={form.end_date} onChange={(e) => setForm({ ...form, end_date: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
            <input type="text" required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location Details</label>
            <textarea rows={3} value={form.location_details} onChange={(e) => setForm({ ...form, location_details: e.target.value })} placeholder="e.g. Full address, directions, parking info..." className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Cost (£)</label>
            <input type="number" step="0.01" min="0" value={form.cost} onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} folder="events" />
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="rounded" />
            <span className="text-sm text-gray-700">Featured event</span>
          </label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Event"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
      />
    </div>
  )
}
