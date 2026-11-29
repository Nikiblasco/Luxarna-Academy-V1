import { z } from 'zod'
import { supabase } from './supabase'
import { STAFF_ROLES } from '../types/auth'
import type { RoleId } from '../types/academy'

const IdRowSchema = z.object({
  code: z.string(),
  role: z.enum(STAFF_ROLES),
  note: z.string().nullable(),
  created_at: z.string(),
  claimed_by: z.string().nullable(),
  claimed_at: z.string().nullable(),
  revoked: z.boolean(),
})

export type StaffIdRow = z.infer<typeof IdRowSchema> & { claimedByName: string | null }
export type IdStatus = 'unused' | 'used' | 'withdrawn'

export function idStatus(row: StaffIdRow): IdStatus {
  return row.claimed_by ? 'used' : row.revoked ? 'withdrawn' : 'unused'
}

/** Every Luxarna ID, newest first, with the name of whoever used it. Admins only. */
export async function fetchStaffIds(): Promise<StaffIdRow[]> {
  const [ids, profiles] = await Promise.all([
    supabase
      .from('staff_ids')
      .select('code, role, note, created_at, claimed_by, claimed_at, revoked')
      .order('created_at', { ascending: false }),
    supabase.from('profiles').select('id, full_name'),
  ])
  if (ids.error) throw ids.error
  if (profiles.error) throw profiles.error

  const names = new Map(
    z
      .array(z.object({ id: z.string(), full_name: z.string() }))
      .parse(profiles.data)
      .map((p) => [p.id, p.full_name]),
  )
  return z
    .array(IdRowSchema)
    .parse(ids.data)
    .map((row) => ({ ...row, claimedByName: row.claimed_by ? (names.get(row.claimed_by) ?? null) : null }))
}

export async function createStaffIds(role: RoleId, count: number, note: string): Promise<string[]> {
  const { data, error } = await supabase.rpc('admin_create_ids', {
    p_role: role,
    p_count: count,
    p_note: note.trim() || null,
  })
  if (error) throw error
  return z.array(z.string()).parse(data)
}

export async function withdrawStaffId(code: string): Promise<void> {
  const { error } = await supabase.rpc('admin_withdraw_id', { p_code: code })
  if (error) throw error
}