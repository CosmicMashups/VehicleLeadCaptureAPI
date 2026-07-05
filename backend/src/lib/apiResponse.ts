import { Response } from "express";

import {
    ApiListResponse,
    ApiResponse,
} from "../types/api";

interface SuccessOptions {
    status?: number;
    message?: string;
}

export function success<T>(
    res: Response,
    data: T,
    options: SuccessOptions = {}
) {
    const {
        status = 200,
        message,
    } = options;

    const response: ApiResponse<T> = {
        success: true,
        ...(message !== undefined && {
            message,
        }),
        data,
    };

    return res.status(status).json(response);
}

export function successWithMeta<
    T,
    M extends object
>(
    res: Response,
    data: T,
    meta: M,
    options: SuccessOptions = {}
) {
    const {
        status = 200,
        message,
    } = options;

    const response: ApiListResponse<T, M> = {
        success: true,
        ...(message !== undefined && {
            message,
        }),
        data,
        meta,
    };

    return res.status(status).json(response);
}