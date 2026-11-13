'use client'

/**
 * 100% Client-Side Recent Local History Vault (IndexedDB).
 * Stores at most the 5 most recently exported files in the user's own browser.
 * Nothing ever leaves the device, and a one-click "Shred All" wipes the store.
 */

const DB_NAME = 'nanoimage-local-vault'
const DB_VERSION = 1
const STORE_NAME = 'recent_exports'
const MAX_ITEMS = 5
const MAX_SINGLE_BYTES = 25 * 1024 * 1024 // Skip huge >25MB archives to keep browser storage light
export const HISTORY_UPDATED_EVENT = 'nanoimage:history-updated'

export type LocalHistoryItem = {
  id: string
  name: string
  mimeType: string
  size: number
  toolSlug: string
  createdAt: number
  blob: Blob
}

function openVault(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'))
      return
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' })
        store.createIndex('createdAt', 'createdAt', { unique: false })
      }
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error ?? new Error('Failed to open IndexedDB'))
  })
}

function emitUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(HISTORY_UPDATED_EVENT))
  }
}

export async function saveToLocalHistory(input: {
  blob: Blob
  name: string
  toolSlug: string
}): Promise<void> {
  if (typeof window === 'undefined' || !input.blob || input.blob.size > MAX_SINGLE_BYTES) return
  try {
    const db = await openVault()
    const existing = await listLocalHistoryFromDb(db)
    // Deduplicate identical consecutive saves (same name + size + tool within 10s)
    const latest = existing[0]
    if (
      latest &&
      latest.name === input.name &&
      latest.size === input.blob.size &&
      latest.toolSlug === input.toolSlug &&
      Date.now() - latest.createdAt < 10_000
    ) {
      db.close()
      return
    }

    const entry: LocalHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      name: input.name || 'nanoimage-export.png',
      mimeType: input.blob.type || 'image/png',
      size: input.blob.size,
      toolSlug: input.toolSlug,
      createdAt: Date.now(),
      blob: input.blob,
    }

    const toDelete = existing.slice(MAX_ITEMS - 1).map((item) => item.id)
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      const store = tx.objectStore(STORE_NAME)
      store.put(entry)
      for (const id of toDelete) store.delete(id)
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
    db.close()
    emitUpdated()
  } catch {
    // Ignore storage quota or private-browsing IndexedDB restrictions silently
  }
}

function listLocalHistoryFromDb(db: IDBDatabase): Promise<LocalHistoryItem[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly')
    const store = tx.objectStore(STORE_NAME)
    const req = store.getAll()
    req.onsuccess = () => {
      const rows = (req.result as LocalHistoryItem[]) ?? []
      rows.sort((a, b) => b.createdAt - a.createdAt)
      resolve(rows.slice(0, MAX_ITEMS))
    }
    req.onerror = () => reject(req.error)
  })
}

export async function listLocalHistory(): Promise<LocalHistoryItem[]> {
  if (typeof window === 'undefined') return []
  try {
    const db = await openVault()
    const items = await listLocalHistoryFromDb(db)
    db.close()
    return items
  } catch {
    return []
  }
}

export async function shredLocalHistory(): Promise<void> {
  if (typeof window === 'undefined') return
  try {
    const db = await openVault()
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite')
      tx.objectStore(STORE_NAME).clear()
      tx.oncomplete = () => resolve()
      tx.onerror = () => reject(tx.error)
    })
    db.close()
    emitUpdated()
  } catch {
    emitUpdated()
  }
}
