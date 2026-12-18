import { useEffect, useState } from 'react'

/** What has been read. A section counts as read the first time it is opened;
    the list lives in this browser only. */
const KEY = 'ps-read'
const EVENT = 'ps-progress'

export function readList(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '[]')
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function markRead(slug: string) {
  const list = readList()
  if (list.includes(slug)) return
  list.push(slug)
  try {
    localStorage.setItem(KEY, JSON.stringify(list))
  } catch {
    /* private mode: the progress simply does not persist */
  }
  window.dispatchEvent(new Event(EVENT))
}

export function useReadSections(): Set<string> {
  const [list, setList] = useState<string[]>(() => readList())
  useEffect(() => {
    const sync = () => setList(readList())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  return new Set(list)
}
