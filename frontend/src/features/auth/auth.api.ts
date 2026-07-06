import { apiClient } from "@/lib/apiClient"
import type { ApiEnvelope } from "@/types/api"
import type { AuthUser } from "@/types/lead"

export interface LoginPayload {
  email: string
  password: string
}

export interface LoginResult {
  token: string
  user: AuthUser
}

export async function login(payload: LoginPayload): Promise<LoginResult> {
  const res = await apiClient.post<ApiEnvelope<LoginResult>>(
    "/auth/login",
    payload,
  )
  return res.data.data
}
