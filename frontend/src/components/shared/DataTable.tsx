import type { ReactNode } from "react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { ErrorPanel } from "@/components/shared/ErrorPanel"
import { SkeletonTable } from "@/components/shared/SkeletonTable"
import { cn } from "@/lib/utils"
import type { ApiError } from "@/types/api"

export interface DataTableColumn<T> {
  key: string
  header: ReactNode
  cell: (row: T) => ReactNode
  className?: string
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  rowKey: (row: T) => string
  rowClassName?: (row: T) => string
  isLoading?: boolean
  error?: ApiError | null
  onRetry?: () => void
  emptyState: ReactNode
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  rowClassName,
  isLoading,
  error,
  onRetry,
  emptyState,
}: DataTableProps<T>) {
  if (isLoading) {
    return <SkeletonTable columns={columns.length} />
  }

  if (error) {
    return (
      <ErrorPanel
        title="Couldn't load leads"
        message={error.message}
        onRetry={onRetry}
      />
    )
  }

  if (data.length === 0) {
    return <>{emptyState}</>
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((col) => (
              <TableHead key={col.key} className={col.className}>
                {col.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={rowKey(row)}
              className={cn(
                "border-l-3 border-l-transparent",
                rowClassName?.(row),
              )}
            >
              {columns.map((col) => (
                <TableCell key={col.key} className={col.className}>
                  {col.cell(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
