import { useQuery } from "@tanstack/react-query"

import { getLeads } from "@/features/leads/leads.api"

/**
 * No dedicated /sources endpoint exists on the backend, so distinct source
 * names are derived from a broad leads fetch. Cached for a long stale time
 * since sources rarely change.
 */
export function useSources() {
  return useQuery({
    queryKey: ["leads", "sources"],
    queryFn: async () => {
      const { leads } = await getLeads({
        page: 1,
        limit: 100,
        sortBy: "dateReceived",
        sortOrder: "desc",
      })
      const names = new Set(leads.map((lead) => lead.source.name))
      return Array.from(names).sort()
    },
    staleTime: 5 * 60_000,
  })
}
