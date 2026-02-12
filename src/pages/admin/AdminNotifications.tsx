import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import type { Notification } from '../../types'

export default function AdminNotifications() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<Notification>({ table: 'notifications' })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Notification | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Notification | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ title: '', message: '', type: 'info', is_active: true, expires_at: '' })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', message: '', type: 'info', is_active: true, expires_at: '' })
    setModalOpen(true)
  }

  const openEdit = (n: Notification) => {
    setEditing(n)
    setForm({ title: n.title, message: n.message, type: n.type, is_active: n.is_active, expires_at: n.expires_at?.slice(0, 16) || '' })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.message) return
    setSaving(true)
    const payload = { title: form.title, message: form.message, type: form.type as 'info' | 'warning' | 'success' | 'error', is_active: form.is_active, expires_at: form.expires_at || null }
    const success = editing ? await updateItem(editing.id, payload) : await createItem(payload as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  const toggleActive = async (n: Notification) => {
    await updateItem(n.id, { is_active: !n.is_active } as any)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Notification</Button>
      </div>

      <DataTable loading={loading} data={items}
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Type', accessor: 'type' },
          {
            header: 'Active',
            accessor: (n) => (
              <button
                onClick={(e) => { e.stopPropagation(); toggleActive(n) }}
                className={`px-2 py-1 rounded text-xs font-medium ${n.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}
              >
                {n.is_active ? 'Active' : 'Inactive'}
              </button>
            ),
          },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Notification' : 'Create Notification'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Message *</label><textarea required rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none">
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="success">Success</option>
                <option value="error">Error</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Expires At</label>
              <input type="datetime-local" value={form.expires_at} onChange={(e) => setForm({ ...form, expires_at: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
            </div>
          </div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="rounded" /><span className="text-sm text-gray-700">Active</span></label>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Notification" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  )
}
