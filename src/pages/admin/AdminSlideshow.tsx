import { useState } from 'react'
import { Plus, AlertCircle } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import { ImageUpload } from '../../components/shared/ImageUpload'
import type { SlideshowImage } from '../../types'

export default function AdminSlideshow() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<SlideshowImage>({ table: 'slideshow_images', orderBy: 'display_order', ascending: true })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<SlideshowImage | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<SlideshowImage | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', image_url: '', description: '', display_order: 0, is_active: true })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', image_url: '', description: '', display_order: 0, is_active: true })
    setModalOpen(true)
  }

  const openEdit = (s: SlideshowImage) => {
    setEditing(s)
    setForm({ title: s.title, image_url: s.image_url, description: s.description || '', display_order: s.display_order, is_active: s.is_active })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.image_url) return
    setSaving(true)
    const payload = { title: form.title, image_url: form.image_url, description: form.description || null, display_order: form.display_order, is_active: form.is_active }
    const success = editing ? await updateItem(editing.id, payload) : await createItem(payload as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Slideshow Images</h1>
          <p className="text-sm text-gray-500 mt-1">{items.length} / 10 images</p>
        </div>
        <Button onClick={openCreate} disabled={items.length >= 10}><Plus className="w-4 h-4 mr-1" /> Add Image</Button>
      </div>
      {items.length >= 10 && (
        <div className="flex items-center gap-2 text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 mb-6 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          Maximum of 10 images reached. Delete an existing image to add a new one.
        </div>
      )}

      <DataTable loading={loading} data={items}
        columns={[
          { header: 'Preview', accessor: (s) => <img src={s.image_url} alt={s.title} className="w-20 h-12 object-cover rounded" /> },
          { header: 'Title', accessor: 'title' },
          { header: 'Order', accessor: (s) => String(s.display_order) },
          { header: 'Active', accessor: (s) => s.is_active ? 'Yes' : 'No' },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Image' : 'Add Image'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><input type="text" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Image *</label><ImageUpload value={form.image_url || null} onChange={(url) => setForm({ ...form, image_url: url || '' })} folder="slideshow" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label><input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="rounded" /><span className="text-sm text-gray-700">Active</span></label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Image" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  )
}
