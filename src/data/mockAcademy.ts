import type { RoleId } from '../types/academy'
import type { StaffRole } from '../types/auth'

export const ROLE_LABELS: Record<RoleId, string> = {
  housekeeping: 'Housekeeping',
  receptionist: 'Receptionist',
  bartender: 'Bartender',
  cook: 'Cook',
  security: 'Security',
  beautician: 'Beautician',
  supervisor: 'Supervisor',
}

export function staffRoleLabel(role: StaffRole): string {
  return role === 'admin' ? 'Administrator' : ROLE_LABELS[role]
}