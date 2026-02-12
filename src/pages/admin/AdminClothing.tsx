import { useState } from 'react'
import { Plus, Trash2, GripVertical } from 'lucide-react'
import { useCrud } from '../../hooks/useCrud'
import { Button } from '../../components/ui/Button'
import { Modal } from '../../components/ui/Modal'
import { DataTable } from '../../components/shared/DataTable'
import { ConfirmDialog } from '../../components/shared/ConfirmDialog'
import { ImageUpload } from '../../components/shared/ImageUpload'
import type { ClothingGuide, ClothingStep } from '../../types'

export default function AdminClothing() {
  const { items, loading, createItem, updateItem, deleteItem } = useCrud<ClothingGuide>({ table: 'clothing_guides', orderBy: 'display_order', ascending: true })
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<ClothingGuide | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<ClothingGuide | null>(null)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    title: '', gender: 'men' as 'men' | 'women', description: '', image_url: null as string | null, display_order: 0,
    steps: [{ step: 1, title: '', description: '', image_url: null }] as ClothingStep[],
  })

  const openCreate = () => {
    setEditing(null)
    setForm({ title: '', gender: 'men', description: '', image_url: null, display_order: 0, steps: [{ step: 1, title: '', description: '', image_url: null }] })
    setModalOpen(true)
  }

  const openEdit = (g: ClothingGuide) => {
    setEditing(g)
    setForm({ title: g.title, gender: g.gender, description: g.description || '', image_url: g.image_url, display_order: g.display_order, steps: g.steps.length > 0 ? g.steps : [{ step: 1, title: '', description: '', image_url: null }] })
    setModalOpen(true)
  }

  const addStep = () => {
    setForm({ ...form, steps: [...form.steps, { step: form.steps.length + 1, title: '', description: '', image_url: null }] })
  }

  const removeStep = (index: number) => {
    const newSteps = form.steps.filter((_, i) => i !== index).map((s, i) => ({ ...s, step: i + 1 }))
    setForm({ ...form, steps: newSteps })
  }

  const updateStep = (index: number, field: keyof ClothingStep, value: string | null) => {
    const newSteps = [...form.steps]
    newSteps[index] = { ...newSteps[index], [field]: value }
    setForm({ ...form, steps: newSteps })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title) return
    setSaving(true)
    const filteredSteps = form.steps.filter((s) => s.title || s.description)
    const payload = { title: form.title, gender: form.gender, description: form.description || null, image_url: form.image_url, display_order: form.display_order, steps: filteredSteps }
    const success = editing ? await updateItem(editing.id, payload) : await createItem(payload as any)
    setSaving(false)
    if (success) setModalOpen(false)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Clothing Guides</h1>
        <Button onClick={openCreate}><Plus className="w-4 h-4 mr-1" /> Add Guide</Button>
      </div>

      <DataTable loading={loading} data={items}
        columns={[
          { header: 'Title', accessor: 'title' },
          { header: 'Gender', accessor: (g) => g.gender.charAt(0).toUpperCase() + g.gender.slice(1) },
          { header: 'Steps', accessor: (g) => String(g.steps.length) },
          { header: 'Order', accessor: (g) => String(g.display_order) },
        ]}
        onEdit={openEdit} onDelete={setDeleteTarget}
      />

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Guide' : 'Add Guide'} size="xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Title *</label><input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Gender *</label>
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value as 'men' | 'women' })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none">
                <option value="men">Men</option>
                <option value="women">Women</option>
              </select>
            </div>
          </div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Description</label><textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" /></div>
          <div><label className="block text-sm font-medium text-gray-700 mb-1">Main Image</label><ImageUpload value={form.image_url} onChange={(url) => setForm({ ...form, image_url: url })} folder="clothing" /></div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">Steps</label>
              <Button type="button" size="sm" variant="ghost" onClick={addStep}><Plus className="w-3 h-3 mr-1" /> Add Step</Button>
            </div>
            <div className="space-y-3">
              {form.steps.map((step, i) => (
                <div key={i} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center text-gray-400"><GripVertical className="w-4 h-4" /></div>
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <span className="text-primary text-sm font-bold">{step.step}</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <input type="text" placeholder="Step title" value={step.title} onChange={(e) => updateStep(i, 'title', e.target.value)} className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                    <textarea placeholder="Step description" rows={2} value={step.description} onChange={(e) => updateStep(i, 'description', e.target.value)} className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none" />
                  </div>
                  {form.steps.length > 1 && (
                    <button type="button" onClick={() => removeStep(i)} className="text-red-400 hover:text-red-600 p-1"><Trash2 className="w-4 h-4" /></button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={async () => { if (deleteTarget) { await deleteItem(deleteTarget.id); setDeleteTarget(null) } }} title="Delete Guide" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  )
}
