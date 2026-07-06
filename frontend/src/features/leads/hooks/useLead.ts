import { useQuery } from "@tanstack/react-query"

import { getLead } from "@/features/leads/leads.api"
import { leadKeys } from "@/features/leads/hooks/leadKeys"

export function useLead(id: string | undefined) {
  return useQuery({
    queryKey: leadKeys.detail(id ?? ""),
    queryFn: () => getLead(id as string),
    enabled: !!id,
  })
}
