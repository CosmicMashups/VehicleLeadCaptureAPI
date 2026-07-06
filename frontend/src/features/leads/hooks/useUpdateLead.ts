import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { updateLead } from "@/features/leads/leads.api"
import { leadKeys } from "@/features/leads/hooks/leadKeys"
import type { UpdateLeadValues } from "@/features/leads/leads.schema"
import type { ApiError } from "@/types/api"

export function useUpdateLead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: Partial<UpdateLeadValues> }) =>
      updateLead(id, values),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.invalidateQueries({ queryKey: leadKeys.detail(variables.id) })
      toast.success("Lead updated.")
    },
    onError: (err: ApiError) => {
      toast.error(err.message || "Failed to update lead.")
    },
  })
}
