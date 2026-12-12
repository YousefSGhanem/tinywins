import type { Member, MemberInput } from '../models/Member'

const STORAGE_KEY = 'tinywins-members'

const defaultMembers: Member[] = [
  { id: 'm1', name: 'Zayneb', color: 'member-teal', roleType: 'CHILD', avatarKey: 'star' },
  { id: 'm2', name: 'Jamal', color: 'member-orange', roleType: 'CHILD', avatarKey: 'rocket' },
  { id: 'm3', name: 'Basma', color: 'member-coral', roleType: 'CHILD', avatarKey: 'heart' },
  { id: 'm4', name: 'Mom', color: 'member-parent', roleType: 'PARENT', avatarKey: 'crown' },
]

function readAll(): Member[] {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return [...defaultMembers]

  try {
    return JSON.parse(raw) as Member[]
  } catch {
    return [...defaultMembers]
  }
}

function writeAll(members: Member[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(members))
}

export async function getAll(): Promise<Member[]> {
  return readAll()
}

export async function create(data: MemberInput): Promise<Member> {
  const member: Member = { id: crypto.randomUUID(), ...data }
  writeAll([...readAll(), member])
  return member
}

export async function update(id: string, data: MemberInput): Promise<Member> {
  const all = readAll()
  const index = all.findIndex((m) => m.id === id)
  if (index === -1) throw new Error('Member not found')

  const updated: Member = { id, ...data }
  all[index] = updated
  writeAll(all)
  return updated
}

export async function remove(id: string): Promise<void> {
  writeAll(readAll().filter((m) => m.id !== id))
}
