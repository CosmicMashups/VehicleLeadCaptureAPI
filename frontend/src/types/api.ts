export interface ApiEnvelope<T> {
  success: boolean
  data: T
}

export interface ApiListEnvelope<T> {
  success: boolean
  data: T[]
  meta: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}

export interface ApiError {
  message: string
  fieldErrors?: Record<string, string[]>
}
