import { useQuery } from "@tanstack/react-query"
import { format } from "date-fns"

import { getLeads } from "@/features/leads/leads.api"
import { LEAD_STATUSES } from "@/types/lead"
import type { Lead, LeadStatus } from "@/types/lead"

export interface DashboardSummary {
  total: number
  byStatus: Record<LeadStatus, number>
  bySource: { source: string; count: number }[]
  overTime: { date: string; count: number }[]
  recent: Lead[]
}

/**
 * No dedicated aggregate/summary endpoint exists on the backend, so the
 * dashboard reduces a broad leads fetch client-side. Acceptable at current
 * data scale; a backend aggregate endpoint would be preferable if lead
 * volume grows substantially.
 */
export function useDashboardSummary() {
  return useQuery({
    queryKey: ["dashboard", "summary"],
    queryFn: async (): Promise<DashboardSummary> => {
      const { leads, meta } = await getLeads({
        page: 1,
        limit: 100,
        sortBy: "dateReceived",
        sortOrder: "desc",
      })

      const byStatus = Object.fromEntries(
        LEAD_STATUSES.map((s) => [s, 0]),
      ) as Record<LeadStatus, number>
      const sourceCounts = new Map<string, number>()
      const dateCounts = new Map<string, number>()

      for (const lead of leads) {
        byStatus[lead.status] += 1
        sourceCounts.set(
          lead.source.name,
          (sourceCounts.get(lead.source.name) ?? 0) + 1,
        )
        const day = format(new Date(lead.dateReceived), "MMM d")
        dateCounts.set(day, (dateCounts.get(day) ?? 0) + 1)
      }

      const bySource = Array.from(sourceCounts.entries())
        .map(([source, count]) => ({ source, count }))
        .sort((a, b) => b.count - a.count)

      const overTime = Array.from(dateCounts.entries())
        .map(([date, count]) => ({ date, count }))
        .reverse()

      return {
        total: meta.total,
        byStatus,
        bySource,
        overTime,
        recent: leads.slice(0, 6),
      }
    },
  })
}
