import axios, { AxiosError } from "axios"

import type { ApiError } from "@/types/api"

const AUTH_STORAGE_KEY = "vlc.auth"

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
})

apiClient.interceptors.request.use((config) => {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY)
  if (raw) {
    const { token } = JSON.parse(raw) as { token?: string }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; errors?: { fieldErrors?: Record<string, string[]> } }>) => {
    if (error.response?.status === 401) {
      window.dispatchEvent(new CustomEvent("auth:unauthorized"))
    }

    const body = error.response?.data
    const apiError: ApiError = {
      message: body?.message ?? error.message ?? "Something went wrong.",
      fieldErrors: body?.errors?.fieldErrors,
    }

    return Promise.reject(apiError)
  },
)

export { AUTH_STORAGE_KEY }
