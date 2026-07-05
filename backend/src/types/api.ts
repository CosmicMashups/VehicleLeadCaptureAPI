export interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export interface ApiListResponse<T, M> extends ApiResponse<T> {
    meta: M;
}

export interface ApiErrorResponse {
    success: false;
    message: string;
    errors?: unknown;
}