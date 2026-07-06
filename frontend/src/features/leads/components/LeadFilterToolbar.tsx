import { Plus, RefreshCcw, Search, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { RoleGate } from "@/components/shared/RoleGate"
import { useSources } from "@/features/leads/hooks/useSources"
import { STATUS_LABELS, WRITE_ROLES } from "@/lib/constants"
import { LEAD_STATUSES } from "@/types/lead"
import type { LeadStatus } from "@/types/lead"

interface LeadFilterToolbarProps {
  search: string
  onSearchChange: (value: string) => void
  status: LeadStatus | "ALL"
  onStatusChange: (value: LeadStatus | "ALL") => void
  source: string
  onSourceChange: (value: string) => void
  onRefresh: () => void
  onClearFilters: () => void
  onCreate: () => void
  hasActiveFilters: boolean
}

export function LeadFilterToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  source,
  onSourceChange,
  onRefresh,
  onClearFilters,
  onCreate,
  hasActiveFilters,
}: LeadFilterToolbarProps) {
  const { data: sources = [] } = useSources()

  return (
    <div className="flex flex-col gap-3 border-b p-3 sm:flex-row sm:flex-wrap sm:items-center">
      <div className="relative min-w-0 flex-1 sm:max-w-xs">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search name, email, vehicle…"
          className="pl-8"
        />
      </div>

      <Select
        value={status}
        onValueChange={(v) => onStatusChange(v as LeadStatus | "ALL")}
      >
        <SelectTrigger className="w-full sm:w-[160px]">
          <SelectValue placeholder="Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All statuses</SelectItem>
          {LEAD_STATUSES.map((s) => (
            <SelectItem key={s} value={s}>
              {STATUS_LABELS[s]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={source} onValueChange={onSourceChange}>
        <SelectTrigger className="w-full sm:w-[160px]">
          <SelectValue placeholder="Source" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="ALL">All sources</SelectItem>
          {sources.map((s) => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
        <Button variant="outline" size="sm" onClick={onRefresh}>
          <RefreshCcw />
          Refresh
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilters}
          disabled={!hasActiveFilters}
        >
          <X />
          Clear filters
        </Button>
        <Tooltip>
          <TooltipTrigger asChild>
            <span>
              <Button variant="outline" size="sm" disabled>
                Export
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>Coming soon</TooltipContent>
        </Tooltip>
        <RoleGate allow={[...WRITE_ROLES]}>
          <Button size="sm" onClick={onCreate}>
            <Plus />
            New Lead
          </Button>
        </RoleGate>
      </div>
    </div>
  )
}
