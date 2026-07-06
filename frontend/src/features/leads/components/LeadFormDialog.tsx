import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useCreateLead } from "@/features/leads/hooks/useCreateLead"
import { useUpdateLead } from "@/features/leads/hooks/useUpdateLead"
import { LeadForm } from "@/features/leads/components/LeadForm"
import type { CreateLeadValues } from "@/features/leads/leads.schema"
import type { Lead } from "@/types/lead"

interface LeadFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead
}

export function LeadFormDialog({ open, onOpenChange, lead }: LeadFormDialogProps) {
  const mode = lead ? "edit" : "create"
  const createMutation = useCreateLead()
  const updateMutation = useUpdateLead()

  const isSubmitting = createMutation.isPending || updateMutation.isPending

  function handleCreate(values: CreateLeadValues) {
    createMutation.mutate(
      { ...values, dateReceived: new Date(values.dateReceived).toISOString() },
      { onSuccess: () => onOpenChange(false) },
    )
  }

  function handleEdit(values: {
    firstName: string
    lastName: string
    email: string
    phone: string
    vehicleOfInterest: string
    source: string
  }) {
    if (!lead) return
    updateMutation.mutate(
      { id: lead.id, values },
      { onSuccess: () => onOpenChange(false) },
    )
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{mode === "create" ? "New lead" : "Edit lead"}</DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Add a new vehicle sales lead to the pipeline."
              : "Update this lead's contact and vehicle details."}
          </DialogDescription>
        </DialogHeader>

        <LeadForm
          mode={mode}
          defaultValues={
            lead
              ? {
                  firstName: lead.firstName,
                  lastName: lead.lastName,
                  email: lead.email,
                  phone: lead.phone,
                  vehicleOfInterest: lead.vehicleOfInterest,
                  source: lead.source.name,
                }
              : undefined
          }
          onSubmit={handleCreate}
          onSubmitEdit={handleEdit}
          isSubmitting={isSubmitting}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
