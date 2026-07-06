import { useState } from "react"
import { ArrowLeft, Calendar, Car, History, Mail, Pencil, Phone, Trash2 } from "lucide-react"
import { useNavigate, useParams } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ConfirmDeleteDialog } from "@/components/shared/ConfirmDeleteDialog"
import { ErrorPanel } from "@/components/shared/ErrorPanel"
import { PageHeader } from "@/components/shared/PageHeader"
import { RoleGate } from "@/components/shared/RoleGate"
import { SkeletonForm } from "@/components/shared/SkeletonForm"
import { StatusDropdown } from "@/components/shared/StatusDropdown"
import { LeadFormDialog } from "@/features/leads/components/LeadFormDialog"
import { StatusHistoryTimeline } from "@/features/leads/components/StatusHistoryTimeline"
import { useDeleteLead } from "@/features/leads/hooks/useDeleteLead"
import { useLead } from "@/features/leads/hooks/useLead"
import { STATUS_COLORS, WRITE_ROLES } from "@/lib/constants"
import { formatDateTime, fullName } from "@/lib/formatters"
import { cn } from "@/lib/utils"

export function LeadDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: lead, isLoading, isError, refetch } = useLead(id)
  const deleteMutation = useDeleteLead()

  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)

  if (isLoading) {
    return (
      <div>
        <PageHeader title="Lead details" />
        <SkeletonForm fields={5} />
      </div>
    )
  }

  if (isError || !lead) {
    return (
      <div>
        <PageHeader title="Lead details" />
        <ErrorPanel
          title="Couldn't load this lead"
          message="It may have been deleted, or there was a network error."
          onRetry={() => refetch()}
        />
      </div>
    )
  }

  function handleDeleteConfirm() {
    if (!lead) return
    deleteMutation.mutate(lead.id, {
      onSuccess: () => navigate("/leads", { replace: true }),
    })
  }

  return (
    <div className="max-w-3xl">
      <Button
        variant="ghost"
        size="sm"
        className="mb-4"
        onClick={() => navigate("/leads")}
      >
        <ArrowLeft />
        Back to leads
      </Button>

      <PageHeader
        title={fullName(lead.firstName, lead.lastName)}
        description={lead.email}
        actions={
          <>
            <StatusDropdown leadId={lead.id} status={lead.status} />
            <RoleGate allow={[...WRITE_ROLES]}>
              <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
                <Pencil />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDeleteOpen(true)}
              >
                <Trash2 />
                Delete
              </Button>
            </RoleGate>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className={cn("status-rail", STATUS_COLORS[lead.status].rail)}>
          <CardHeader>
            <CardTitle className="text-sm font-medium">Lead information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="size-4" /> {lead.email}
            </div>
            <div className="tabular flex items-center gap-2 text-muted-foreground">
              <Phone className="size-4" /> {lead.phone}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Car className="size-4" /> {lead.vehicleOfInterest}
            </div>
            <Separator />
            <div className="flex justify-between">
              <span className="text-muted-foreground">Source</span>
              <span>{lead.source.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Date received</span>
              <span className="tabular flex items-center gap-1 text-[13px]">
                <Calendar className="size-3.5" /> {formatDateTime(lead.dateReceived)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Created</span>
              <span className="tabular text-[13px]">{formatDateTime(lead.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Last updated</span>
              <span className="tabular text-[13px]">{formatDateTime(lead.updatedAt)}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <History className="size-4" />
              Status history
            </CardTitle>
          </CardHeader>
          <CardContent>
            <StatusHistoryTimeline history={lead.statusHistory} />
          </CardContent>
        </Card>
      </div>

      <LeadFormDialog open={editOpen} onOpenChange={setEditOpen} lead={lead} />

      <ConfirmDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={handleDeleteConfirm}
        isDeleting={deleteMutation.isPending}
        leadName={fullName(lead.firstName, lead.lastName)}
        leadEmail={lead.email}
        vehicle={lead.vehicleOfInterest}
      />
    </div>
  )
}
