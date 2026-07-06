import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { deleteLead } from "@/features/leads/leads.api"
import { leadKeys } from "@/features/leads/hooks/leadKeys"
import type { ApiError } from "@/types/api"

export function useDeleteLead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => deleteLead(id),
    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      queryClient.removeQueries({ queryKey: leadKeys.detail(id) })
      toast.success("Lead deleted.")
    },
    onError: (err: ApiError) => {
      toast.error(err.message || "Failed to delete lead.")
    },
  })
}
