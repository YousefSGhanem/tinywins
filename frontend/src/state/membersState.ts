import { ref } from 'vue'
import type { Member, MemberInput } from '../models/Member'
import * as memberService from '../services/MemberService'

export const members = ref<Member[]>([])
export const loading = ref(false)
export const error = ref<string | null> (null)

async function run(action: () => Promise<void>): Promise<void> {
  loading.value = true
  error.value = null
  try {
    await action()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Unknown error'
  } finally {
    loading.value = false
  }
}

async function refreshMembers(): Promise<void> {
  members.value = await memberService.getAll()
}

export async function loadMembers(): Promise<void> {
  await run(refreshMembers)
}

export async function addMember(data: MemberInput): Promise<void> {
  await run(async () => {
    await memberService.create(data)
    await refreshMembers()
  })
}

export async function updateMember(id: string, data: MemberInput): Promise<void> {
  await run(async () => {
    await memberService.update(id, data)
    await refreshMembers()
  })
}

export async function deleteMember(id: string): Promise<void> {
  await run(async () => {
    await memberService.remove(id)
    await refreshMembers()
  })
}
