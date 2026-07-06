import { useState } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { Plus, Users } from "lucide-react"
import { useNavigate } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { ConfirmDeleteDialog } from "@/components/shared/ConfirmDeleteDialog"
import { DataTable, type DataTableColumn } from "@/components/shared/DataTable"
import { EmptyState } from "@/components/shared/EmptyState"
import { PageHeader } from "@/components/shared/PageHeader"
import { Pagination } from "@/components/shared/Pagination"
import { StatusDropdown } from "@/components/shared/StatusDropdown"
import { RoleGate } from "@/components/shared/RoleGate"
import { LeadFilterToolbar } from "@/features/leads/components/LeadFilterToolbar"
import { LeadFormDialog } from "@/features/leads/components/LeadFormDialog"
import { LeadMobileCard } from "@/features/leads/components/LeadMobileCard"
import { LeadRowActions } from "@/features/leads/components/LeadRowActions"
import { SortableHeader } from "@/features/leads/components/SortableHeader"
import { useDeleteLead } from "@/features/leads/hooks/useDeleteLead"
import { leadKeys } from "@/features/leads/hooks/leadKeys"
import { useLeads } from "@/features/leads/hooks/useLeads"
import { useDebouncedValue } from "@/hooks/useDebouncedValue"
import { formatDate, fullName } from "@/lib/formatters"
import { STATUS_COLORS, WRITE_ROLES } from "@/lib/constants"
import type { ApiError } from "@/types/api"
import type { Lead, LeadStatus } from "@/types/lead"

const DEFAULT_LIMIT = 10

export function LeadsPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const [search, setSearch] = useState("")
  const [status, setStatus] = useState<LeadStatus | "ALL">("ALL")
  const [source, setSource] = useState("ALL")
  const [sortBy, setSortBy] = useState("dateReceived")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(DEFAULT_LIMIT)

  const [formOpen, setFormOpen] = useState(false)
  const [editingLead, setEditingLead] = useState<Lead | undefined>(undefined)
  const [deletingLead, setDeletingLead] = useState<Lead | undefined>(undefined)

  const debouncedSearch = useDebouncedValue(search, 400)

  const filters = {
    search: debouncedSearch,
    status,
    source,
    page,
    limit,
    sortBy,
    sortOrder,
  }

  const { data, isLoading, isError, error, refetch } = useLeads(filters)
  const deleteMutation = useDeleteLead()

  const hasActiveFilters =
    !!debouncedSearch || status !== "ALL" || source !== "ALL"

  function handleSort(field: string) {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
    } else {
      setSortBy(field)
      setSortOrder("asc")
    }
    setPage(1)
  }

  function handleClearFilters() {
    setSearch("")
    setStatus("ALL")
    setSource("ALL")
    setPage(1)
  }

  function openCreate() {
    setEditingLead(undefined)
    setFormOpen(true)
  }

  function openEdit(lead: Lead) {
    setEditingLead(lead)
    setFormOpen(true)
  }

  function handleDeleteConfirm() {
    if (!deletingLead) return
    deleteMutation.mutate(deletingLead.id, {
      onSuccess: () => setDeletingLead(undefined),
    })
  }

  const columns: DataTableColumn<Lead>[] = [
    {
      key: "name",
      header: (
        <SortableHeader
          label="Name"
          field="firstName"
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
      ),
      cell: (lead) => (
        <button
          type="button"
          onClick={() => navigate(`/leads/${lead.id}`)}
          className="font-medium hover:underline"
        >
          {fullName(lead.firstName, lead.lastName)}
        </button>
      ),
    },
    {
      key: "email",
      header: (
        <SortableHeader
          label="Email"
          field="email"
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
      ),
      cell: (lead) => <span className="text-muted-foreground">{lead.email}</span>,
    },
    {
      key: "phone",
      header: "Phone",
      cell: (lead) => <span className="tabular text-[13px]">{lead.phone}</span>,
    },
    {
      key: "vehicle",
      header: "Vehicle",
      cell: (lead) => lead.vehicleOfInterest,
    },
    {
      key: "source",
      header: "Source",
      cell: (lead) => lead.source.name,
    },
    {
      key: "status",
      header: "Status",
      cell: (lead) => <StatusDropdown leadId={lead.id} status={lead.status} />,
    },
    {
      key: "dateReceived",
      header: (
        <SortableHeader
          label="Date received"
          field="dateReceived"
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={handleSort}
        />
      ),
      cell: (lead) => (
        <span className="tabular text-[13px] text-muted-foreground">
          {formatDate(lead.dateReceived)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      className: "w-10",
      cell: (lead) => (
        <LeadRowActions lead={lead} onEdit={openEdit} onDelete={setDeletingLead} />
      ),
    },
  ]

  const emptyState = hasActiveFilters ? (
    <EmptyState
      icon={Users}
      title="No leads match your filters"
      description="Try adjusting or clearing your search and filters."
      action={
        <Button variant="outline" size="sm" onClick={handleClearFilters}>
          Clear filters
        </Button>
      }
    />
  ) : (
    <EmptyState
      icon={Users}
      title="No leads yet"
      description="Create your first lead to start tracking your sales pipeline."
      action={
        <RoleGate allow={[...WRITE_ROLES]}>
          <Button size="sm" onClick={openCreate}>
            <Plus />
            New Lead
          </Button>
        </RoleGate>
      }
    />
  )

  return (
    <div>
      <PageHeader title="Leads" description="Manage and track vehicle sales leads." />

      <div className="rounded-lg border">
        <LeadFilterToolbar
          search={search}
          onSearchChange={(v) => {
            setSearch(v)
            setPage(1)
          }}
          status={status}
          onStatusChange={(v) => {
            setStatus(v)
            setPage(1)
          }}
          source={source}
          onSourceChange={(v) => {
            setSource(v)
            setPage(1)
          }}
          onRefresh={() => queryClient.invalidateQueries({ queryKey: leadKeys.lists() })}
          onClearFilters={handleClearFilters}
          onCreate={openCreate}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="hidden md:block">
          <DataTable
            columns={columns}
            data={data?.leads ?? []}
            rowKey={(lead) => lead.id}
            rowClassName={(lead) => STATUS_COLORS[lead.status].rail}
            isLoading={isLoading}
            error={isError ? (error as ApiError) : null}
            onRetry={() => refetch()}
            emptyState={emptyState}
          />
        </div>

        <div className="space-y-3 p-3 md:hidden">
          {isLoading ? (
            <p className="py-8 text-center text-sm text-muted-foreground">
              Loading leads…
            </p>
          ) : data && data.leads.length > 0 ? (
            data.leads.map((lead) => (
              <LeadMobileCard
                key={lead.id}
                lead={lead}
                onEdit={openEdit}
                onDelete={setDeletingLead}
              />
            ))
          ) : (
            emptyState
          )}
        </div>

        {data && data.leads.length > 0 && (
          <Pagination
            page={data.meta.page}
            totalPages={data.meta.totalPages}
            total={data.meta.total}
            limit={data.meta.limit}
            onPageChange={setPage}
            onLimitChange={(l) => {
              setLimit(l)
              setPage(1)
            }}
          />
        )}
      </div>

      <LeadFormDialog open={formOpen} onOpenChange={setFormOpen} lead={editingLead} />

      {deletingLead && (
        <ConfirmDeleteDialog
          open={!!deletingLead}
          onOpenChange={(open) => !open && setDeletingLead(undefined)}
          onConfirm={handleDeleteConfirm}
          isDeleting={deleteMutation.isPending}
          leadName={fullName(deletingLead.firstName, deletingLead.lastName)}
          leadEmail={deletingLead.email}
          vehicle={deletingLead.vehicleOfInterest}
        />
      )}
    </div>
  )
}
