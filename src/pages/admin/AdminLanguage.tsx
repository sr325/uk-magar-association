import { useState } from 'react'
import { Plus } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import type { LanguageResource } from '../../types'

export default function AdminLanguage() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<LanguageResource>({ table: 'language_resources', orderBy: 'display_order', ascending: true })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<LanguageResource | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<LanguageResource | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({ category: '', english_word: '', magar_word: '', pronunciation: '', audio_url: '', display_order: 0 })

  const openCreate = () => {
    setEditing(null)
    setForm({ category: '', english_word: '', magar_word: '', pronunciation: '', audio_url: '', display_order: 0 })
    setModalOpen(true)
  }

  const openEdit = (r: LanguageResource) => {
    setEditing(r)
    setForm({ category: r.category, english_word: r.english_word, magar_word: r.magar_word, pronunciation: r.pronunciation || '', audio_url: r.audio_url || '', display_order: r.display_order })
    setModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.category || !form.english_word || !form.magar_word) return
    setSaving(true)
    const payload = { ...form, pronunciation: form.pronunciation || null, audio_url: form.audio_url || null }
    const success = editing ? await updateItem(editing.id, payload) : await createItem(payload as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Language Resources</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Word</Button>
      </div>

      <DataTable loading={loading} data={items}
        columns={[
          { header: 'Category', accessor: 'category' },
          { header: 'English', accessor: 'english_word' },
          { header: 'Magar', accessor: 'magar_word' },
          { header: 'Pronunciation', accessor: (r) => r.pronunciation || '-' },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Word' : 'Add Word'} size="md">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Category *</label><input type="text" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" placeholder="e.g. Greetings, Family, Numbers" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">English *</label><input type="text" required value={form.english_word} onChange={(e) => setForm({ ...form, english_word: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Magar *</label><input type="text" required value={form.magar_word} onChange={(e) => setForm({ ...form, magar_word: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Pronunciation</label><input type="text" value={form.pronunciation} onChange={(e) => setForm({ ...form, pronunciation: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label><input type="number" value={form.display_order} onChange={(e) => setForm({ ...form, display_order: Number(e.target.value) })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Audio URL</label><input type="url" value={form.audio_url} onChange={(e) => setForm({ ...form, audio_url: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Word" message={`Delete "${deleteTarget?.english_word}"?`} />
    </div>
  )
}
