import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import { ImageUpload } from '../../components/shared/ImageUpload'
import { formatDate } from '../../lib/utils'
import type { News } from '../../types'

export default function AdminNews() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<News>({ table: 'news', orderBy: 'published_at' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<News | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<News | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', content: '', excerpt: '', image_url: null as string | null, author: '', is_published: true })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', content: '', excerpt: '', image_url: null, author: '', is_published: true })
    setModalOpen(true)
  }

  const openEdit = (n: News) => {
    setEditing(n)
    setForm({ title: n.title, content: n.content, excerpt: n.excerpt || '', image_url: n.image_url, author: n.author || '', is_published: n.is_published })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.content) return
    setSaving(true)
    const payload = { title: form.title, content: form.content, excerpt: form.excerpt || null, image_url: form.image_url, author: form.author || null, is_published: form.is_published }
    const success = editing ? await updateItem(editing.id, payload) : await createItem(payload as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">News</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Article</Button>
      </div>

      <DataTable loading={loading} data={items}
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Author', accessor: (n) => n.author || '-' },
          { header: 'Published', accessor: (n) => formatDate(n.published_at) },
          { header: 'Status', accessor: (n) => n.is_published ? 'Published' : 'Draft' },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Article' : 'Create Article'} size="lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Excerpt</label><input type="text" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="Short summary" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Content *</label><textarea required rows={6} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Author</label><input type="text" value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Image</label><ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} folder="news" /></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_published} onChange={(e) => setForm({ ...form, is_published: e.target.checked })} className="rounded" /><span className="text-sm text-gray-700">Published</span></label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Article" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  )
}
