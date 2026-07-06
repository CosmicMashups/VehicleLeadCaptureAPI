import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

import { createLead } from "@/features/leads/leads.api"
import { leadKeys } from "@/features/leads/hooks/leadKeys"
import type { ApiError } from "@/types/api"

export function useCreateLead() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createLead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leadKeys.lists() })
      toast.success("Lead created.")
    },
    onError: (err: ApiError) => {
      toast.error(err.message || "Failed to create lead.")
    },
  })
}
