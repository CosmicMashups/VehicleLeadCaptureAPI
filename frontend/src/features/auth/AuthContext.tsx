import * as React from "react"
import { createContext, useCallback, useEffect, useMemo, useState } from "react"

import { AUTH_STORAGE_KEY } from "@/lib/apiClient"
import type { AuthUser, UserRole } from "@/types/lead"
import { login as loginRequest, type LoginPayload } from "@/features/auth/auth.api"

interface StoredAuth {
  token: string
  user: AuthUser
}

interface AuthContextValue {
  user: AuthUser | null
  token: string | null
  isAuthenticated: boolean
  isHydrated: boolean
  login: (payload: LoginPayload) => Promise<void>
  logout: () => void
  hasRole: (...roles: UserRole[]) => boolean
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

function readStoredAuth(): StoredAuth | null {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as StoredAuth
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [auth, setAuth] = useState<StoredAuth | null>(null)
  const [isHydrated, setIsHydrated] = useState(false)

  useEffect(() => {
    setAuth(readStoredAuth())
    setIsHydrated(true)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    setAuth(null)
  }, [])

  useEffect(() => {
    const onUnauthorized = () => logout()
    window.addEventListener("auth:unauthorized", onUnauthorized)
    return () => window.removeEventListener("auth:unauthorized", onUnauthorized)
  }, [logout])

  const login = useCallback(async (payload: LoginPayload) => {
    const result = await loginRequest(payload)
    const stored: StoredAuth = { token: result.token, user: result.user }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(stored))
    setAuth(stored)
  }, [])

  const hasRole = useCallback(
    (...roles: UserRole[]) => !!auth?.user && roles.includes(auth.user.role),
    [auth],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      user: auth?.user ?? null,
      token: auth?.token ?? null,
      isAuthenticated: !!auth,
      isHydrated,
      login,
      logout,
      hasRole,
    }),
    [auth, isHydrated, login, logout, hasRole],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
