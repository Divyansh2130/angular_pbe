export enum ErrorCode {
    // Client errors
    VALIDATION_FAILED = "VALIDATION_FAILED", USER_NOT_FOUND = "USER_NOT_FOUND",

    // Authentication errors
    AUTH_TOKEN_EXPIRED = "AUTH_TOKEN_EXPIRED", AUTH_TOKEN_MISSING = "AUTH_TOKEN_MISSING",

    // Server errors
    SERVER_DATABASE_FAILURE = "SERVER_DATABASE_FAILURE",
    SERVER_TIMEOUT = "SERVER_TIMEOUT",
    SERVER_UNKNOWN_ERROR = "SERVER_UNKNOWN_ERROR",

    // Invalid route
    ROUTE_NOT_FOUND = "ROUTE_NOT_FOUND",

    // CMS Data Error
    CMS_DATA_ERROR = "CMS_DATA_ERROR",
    CMS_REQUEST_FAILED = "CMS_REQUEST_FAILED"
}

export interface SuccessApiResponse<T> {
    success: true
    data: T
}

export interface FailedApiResponse {
    success: false
    code: ErrorCode
    message?: string
}

export type ApiResponse<T> = SuccessApiResponse<T> | FailedApiResponse