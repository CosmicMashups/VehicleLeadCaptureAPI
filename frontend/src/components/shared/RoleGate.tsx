import type { ReactNode } from "react"

import { useAuth } from "@/features/auth/AuthContext"
import type { UserRole } from "@/types/lead"

interface RoleGateProps {
  allow: UserRole[]
  children: ReactNode
  fallback?: ReactNode
}

export function RoleGate({ allow, children, fallback = null }: RoleGateProps) {
  const { hasRole } = useAuth()
  return hasRole(...allow) ? <>{children}</> : <>{fallback}</>
}
