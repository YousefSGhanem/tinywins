import { ref } from 'vue'
import type { Member, MemberInput } from '../models/Member'
import * as memberService from '../services/MemberService'

export const members = ref<Member[]>([])

export async function loadMembers(): Promise<void> {
  members.value = await memberService.getAll()
}

export async function addMember(data: MemberInput): Promise<void> {
  await memberService.create(data)
  await loadMembers()
}

export async function updateMember(id: string, data: MemberInput): Promise<void> {
  await memberService.update(id, data)
  await loadMembers()
}

export async function deleteMember(id: string): Promise<void> {
  await memberService.remove(id)
  await loadMembers()
}
