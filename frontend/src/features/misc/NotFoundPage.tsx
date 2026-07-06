import { FileQuestion } from "lucide-react"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/shared/EmptyState"

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <EmptyState
        icon={FileQuestion}
        title="Page not found"
        description="The page you're looking for doesn't exist or was moved."
        action={
          <Button asChild size="sm">
            <Link to="/dashboard">Go to dashboard</Link>
          </Button>
        }
      />
    </div>
  )
}
