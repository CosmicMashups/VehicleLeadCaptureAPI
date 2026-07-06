import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { RoleGate } from "@/components/shared/RoleGate"
import { WRITE_ROLES } from "@/lib/constants"
import type { Lead } from "@/types/lead"

interface LeadRowActionsProps {
  lead: Lead
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
}

export function LeadRowActions({ lead, onEdit, onDelete }: LeadRowActionsProps) {
  const navigate = useNavigate()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="size-8">
          <MoreHorizontal className="size-4" />
          <span className="sr-only">Open actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => navigate(`/leads/${lead.id}`)}>
          <Eye />
          View
        </DropdownMenuItem>
        <RoleGate allow={[...WRITE_ROLES]}>
          <DropdownMenuItem onClick={() => onEdit(lead)}>
            <Pencil />
            Edit
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={() => onDelete(lead)}>
            <Trash2 />
            Delete
          </DropdownMenuItem>
        </RoleGate>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
