import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react"

interface SortableHeaderProps {
  label: string
  field: string
  sortBy: string
  sortOrder: "asc" | "desc"
  onSort: (field: string) => void
}

export function SortableHeader({
  label,
  field,
  sortBy,
  sortOrder,
  onSort,
}: SortableHeaderProps) {
  const isActive = sortBy === field

  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className="inline-flex items-center gap-1 hover:text-foreground"
    >
      {label}
      {isActive ? (
        sortOrder === "asc" ? (
          <ChevronUp className="size-3.5" />
        ) : (
          <ChevronDown className="size-3.5" />
        )
      ) : (
        <ChevronsUpDown className="size-3.5 opacity-40" />
      )}
    </button>
  )
}
