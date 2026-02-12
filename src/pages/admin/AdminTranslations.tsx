import { useState } from 'react'
import { Plus, Search } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import type { Translation } from '../../types'

export default function AdminTranslations() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<Translation>({ table: 'translations', orderBy: 'key', ascending: true })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Translation | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Translation | null>(null)
  const [saving, setSaving] = useState(false)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ key: '', en: '', np: '' })

  const filtered = search
    ? items.filter((t) => t.key.includes(search) || t.en.toLowerCase().includes(search.toLowerCase()))
    : items

  const openCreate = () => {
    setEditing(null)
    setForm({ key: '', en: '', np: '' })
    setModalOpen(true)
  }

  const openEdit = (t: Translation) => {
    setEditing(t)
    setForm({ key: t.key, en: t.en, np: t.np })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.key || !form.en || !form.np) return
    setSaving(true)
    const success = editing ? await updateItem(editing.id, form) : await createItem(form as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Translations</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Translation</Button>
      </div>

      <div className="mb-4 relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search translations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none"
        />
      </div>

      <DataTable loading={loading} data={filtered}
        columns={[
          { header: 'Key', accessor: 'key' },
          { header: 'English', accessor: 'en' },
          { header: 'Nepali', accessor: 'np' },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Translation' : 'Add Translation'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Key *</label><input type="text" required value={form.key} onChange={(e) => setForm({ ...form, key: e.target.value })} disabled={!!editing} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none disabled:bg-gray-100" placeholder="e.g. nav.home" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">English *</label><input type="text" required value={form.en} onChange={(e) => setForm({ ...form, en: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Nepali (नेपाली) *</label><input type="text" required value={form.np} onChange={(e) => setForm({ ...form, np: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Translation" message={`Delete key "${deleteTarget?.key}"?`} />
    </div>
  )
}
