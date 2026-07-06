import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { updateLeadStatus } from "@/features/leads/leads.api"
import { leadKeys } from "@/features/leads/hooks/leadKeys"
import type { LeadListResult } from "@/features/leads/leads.api"
import type { ApiError } from "@/types/api"
import type { LeadDetail, LeadStatus } from "@/types/lead"

interface Variables {
  id: string
  status: LeadStatus
}

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }: Variables) => updateLeadStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: leadKeys.lists() })
      await queryClient.cancelQueries({ queryKey: leadKeys.detail(id) })

      const previousLists = queryClient.getQueriesData<LeadListResult>({
        queryKey: leadKeys.lists(),
      })
      const previousDetail = queryClient.getQueryData<LeadDetail>(
        leadKeys.detail(id),
      )

      previousLists.forEach(([queryKey, data]) => {
        if (!data) return
        queryClient.setQueryData<LeadListResult>(queryKey, {
          ...data,
          leads: data.leads.map((lead) =>
            lead.id === id ? { ...lead, status } : lead,
          ),
        })
      })

      if (previousDetail) {
        queryClient.setQueryData<LeadDetail>(leadKeys.detail(id), {
          ...previousDetail,
          status,
        })
      }

      return { previousLists, previousDetail, id }
    },
    onError: (err: ApiError, _variables, context) => {
      context?.previousLists.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data)
      })
      if (context?.previousDetail) {
        queryClient.setQueryData(leadKeys.detail(context.id), context.previousDetail)
      }
      toast.error(err.message || "Failed to update status.")
    },
    onSuccess: () => {
      toast.success("Status updated.")
    },
    onSettled: (_data, _error, variables) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(variables.id) })
    },
  })
}
