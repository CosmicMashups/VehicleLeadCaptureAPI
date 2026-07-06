export const LEAD_STATUSES = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "FOLLOW_UP",
  "LOST",
] as const

export type LeadStatus = (typeof LEAD_STATUSES)[number]

export interface Source {
  id: number
  name: string
}

export interface StatusHistoryEntry {
  id: number
  leadId: string
  fromStatus: LeadStatus | null
  toStatus: LeadStatus
  createdAt: string
}

export interface Lead {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  vehicleOfInterest: string
  status: LeadStatus
  dateReceived: string
  source: Source
  createdAt: string
  updatedAt: string
}

export interface LeadDetail extends Lead {
  statusHistory: StatusHistoryEntry[]
}

export type UserRole = "ADMIN" | "MANAGER" | "SALES_REP" | "ANALYST"

export interface AuthUser {
  id: string
  email: string
  role: UserRole
}
