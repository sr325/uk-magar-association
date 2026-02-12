import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import { ImageUpload } from '../../components/shared/ImageUpload'
import type { HistorySection } from '../../types'

export default function AdminHistory() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<HistorySection>({ table: 'history_sections', orderBy: 'display_order', ascending: true })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<HistorySection | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<HistorySection | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', image_url: null as string | null, display_order: 0 })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', content: '', image_url: null, display_order: 0 })
    setModalOpen(true)
  }

  const openEdit = (s: HistorySection) => {
    setEditing(s)
    setForm({ title: s.title, content: s.content, image_url: s.image_url, display_order: s.display_order })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.content) return
    setSaving(true)
    const success = editing ? await updateItem(editing.id, form) : await createItem(form as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">History Sections</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Section</Button>
      </div>

      <DataTable loading={loading} data={items}
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Content', accessor: (s) => s.content.slice(0, 80) + '...' },
          { header: 'Order', accessor: (s) => String(s.display_order) },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Section' : 'Add Section'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Content *</label><textarea required rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Image</label><ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} folder="history" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label><input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Section" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  )
}
