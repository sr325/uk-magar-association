import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

interface UseCrudOptions {
  table: string
  orderBy?: string
  ascending?: boolean
}

export function useCrud<T extends { id: string }>({ table, orderBy = 'created_at', ascending = false }: UseCrudOptions) {
  const [items, setItems] = useState<T[]>([])
  const [loading, setLoading] = useState(true)

  const fetchItems = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order(orderBy, { ascending })

    if (error) {
      toast.error(`Failed to load ${table}`)
    } else {
      setItems((data as T[]) || [])
    }
    setLoading(false)
  }, [table, orderBy, ascending])

  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  const createItem = async (item: Omit<T, 'id' | 'created_at' | 'updated_at'>) => {
    const { error } = await supabase.from(table).insert(item)
    if (error) {
      toast.error(`Failed to create: ${error.message}`)
      return false
    }
    toast.success('Created successfully')
    await fetchItems()
    return true
  }

  const updateItem = async (id: string, updates: Partial<T>) => {
    const { error } = await supabase.from(table).update(updates).eq('id', id)
    if (error) {
      toast.error(`Failed to update: ${error.message}`)
      return false
    }
    toast.success('Updated successfully')
    await fetchItems()
    return true
  }

  const deleteItem = async (id: string) => {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) {
      toast.error(`Failed to delete: ${error.message}`)
      return false
    }
    toast.success('Deleted successfully')
    await fetchItems()
    return true
  }

  return { items, loading, fetchItems, createItem, updateItem, deleteItem }
}
