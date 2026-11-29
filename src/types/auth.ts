import { z } from 'zod'

export const STAFF_ROLES = [
  'housekeeping',
  'receptionist',
  'bartender',
  'cook',
  'security',
  'beautician',
  'supervisor',
  'admin',
] as const

/** A row of the profiles table. Checked on arrival, because it comes from the network. */
export const ProfileSchema = z.object({
  id: z.string().min(1),
  full_name: z.string(),
  email: z.string(),
  role: z.enum(STAFF_ROLES),
  luxarna_id: z.string(),
})

export type Profile = z.infer<typeof ProfileSchema>
export type StaffRole = Profile['role']