import { apiClient } from "@/lib/apiClient"
import type { ApiEnvelope, ApiListEnvelope } from "@/types/api"
import type { Lead, LeadDetail, LeadStatus } from "@/types/lead"
import type { CreateLeadValues, UpdateLeadValues } from "@/features/leads/leads.schema"

export interface LeadFilters {
  search?: string
  status?: LeadStatus | "ALL"
  source?: string | "ALL"
  page: number
  limit: number
  sortBy: string
  sortOrder: "asc" | "desc"
}

export interface LeadListResult {
  leads: Lead[]
  meta: ApiListEnvelope<Lead>["meta"]
}

export async function getLeads(filters: LeadFilters): Promise<LeadListResult> {
  const params: Record<string, string | number> = {
    page: filters.page,
    limit: filters.limit,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
  }
  if (filters.search) params.search = filters.search
  if (filters.status && filters.status !== "ALL") params.status = filters.status
  if (filters.source && filters.source !== "ALL") params.source = filters.source

  const res = await apiClient.get<ApiListEnvelope<Lead>>("/leads", { params })
  return { leads: res.data.data, meta: res.data.meta }
}

export async function getLead(id: string): Promise<LeadDetail> {
  const res = await apiClient.get<ApiEnvelope<LeadDetail>>(`/leads/${id}`)
  return res.data.data
}

export async function createLead(payload: CreateLeadValues): Promise<Lead> {
  const res = await apiClient.post<ApiEnvelope<Lead>>("/leads", payload)
  return res.data.data
}

export async function updateLead(
  id: string,
  payload: Partial<UpdateLeadValues>,
): Promise<Lead> {
  const res = await apiClient.patch<ApiEnvelope<Lead>>(`/leads/${id}`, payload)
  return res.data.data
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
): Promise<Lead> {
  const res = await apiClient.patch<ApiEnvelope<Lead>>(`/leads/${id}/status`, {
    status,
  })
  return res.data.data
}

export async function deleteLead(id: string): Promise<void> {
  await apiClient.delete(`/leads/${id}`)
}
