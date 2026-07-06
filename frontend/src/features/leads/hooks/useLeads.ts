import { keepPreviousData, useQuery } from "@tanstack/react-query"

import { getLeads, type LeadFilters } from "@/features/leads/leads.api"
import { leadKeys } from "@/features/leads/hooks/leadKeys"

export function useLeads(filters: LeadFilters) {
  return useQuery({
    queryKey: leadKeys.list(filters),
    queryFn: () => getLeads(filters),
    placeholderData: keepPreviousData,
  })
}
