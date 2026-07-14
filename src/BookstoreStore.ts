// Node/Express + TypeScript bookstore API (build variant 5)

export interface Bookstore {
  id: number
  name: string
  notes?: string
}

const items: Bookstore[] = []
let seq = 0

export function all(): Bookstore[] {
  return items
}

export function add(name: string): Bookstore {
  const item: Bookstore = { id: ++seq, name }
  items.push(item)
  return item
}
