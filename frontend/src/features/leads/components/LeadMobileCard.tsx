import { useNavigate } from "react-router-dom"

import { Card, CardContent } from "@/components/ui/card"
import { StatusDropdown } from "@/components/shared/StatusDropdown"
import { LeadRowActions } from "@/features/leads/components/LeadRowActions"
import { STATUS_COLORS } from "@/lib/constants"
import { formatDate, fullName } from "@/lib/formatters"
import { cn } from "@/lib/utils"
import type { Lead } from "@/types/lead"

interface LeadMobileCardProps {
  lead: Lead
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
}

export function LeadMobileCard({ lead, onEdit, onDelete }: LeadMobileCardProps) {
  const navigate = useNavigate()

  return (
    <Card className={cn("status-rail p-0", STATUS_COLORS[lead.status].rail)}>
      <CardContent className="flex flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={() => navigate(`/leads/${lead.id}`)}
            className="text-left font-medium hover:underline"
          >
            {fullName(lead.firstName, lead.lastName)}
          </button>
          <LeadRowActions lead={lead} onEdit={onEdit} onDelete={onDelete} />
        </div>
        <p className="text-sm text-muted-foreground">{lead.email}</p>
        <p className="tabular text-[13px] text-muted-foreground">{lead.phone}</p>
        <p className="text-sm">{lead.vehicleOfInterest}</p>
        <div className="flex items-center justify-between pt-1">
          <span className="tabular text-[11px] text-muted-foreground">
            {lead.source.name} · {formatDate(lead.dateReceived)}
          </span>
          <StatusDropdown leadId={lead.id} status={lead.status} />
        </div>
      </CardContent>
    </Card>
  )
}
