import "server-only";

import type { APIError } from "better-auth/api";

interface ErrorResponse {
  status: number;
  code: string;
  message: string;
  data?: Record<string, unknown>;
}

/**
 * Maps API error status to a structured error response.
 * @param error - The API error object.
 * @returns A structured error response.
 */
export const handleErrorResponse = (error: APIError): ErrorResponse => {
  const errorMap: Record<string, ErrorResponse> = {
    UNAUTHORIZED: {
      status: 401,
      code: "UNAUTHORIZED",
      message: "Invalid email or password. Please try again.",
    },
    BAD_REQUEST: {
      status: 400,
      code: "BAD_REQUEST",
      message: "Invalid email.",
    },
    CONFLICT: {
      status: 409,
      code: "CONFLICT",
      message: "User already exists.",
    },
    FORBIDDEN: {
      status: 403,
      code: "FORBIDDEN",
      message: "You are not authorized to access this resource.",
    },
    INTERNAL_SERVER_ERROR: {
      status: 500,
      code: "INTERNAL_SERVER_ERROR",
      message: "Something went wrong.",
    },
    NOT_FOUND: {
      status: 404,
      code: "NOT_FOUND",
      message: "Resource not found.",
    },
    UNPROCESSABLE_ENTITY: {
      status: 422,
      code: "UNPROCESSABLE_ENTITY",
      message: error.message,
    },
    PAYMENT_REQUIRED: {
      status: 402,
      code: "PAYMENT_REQUIRED",
      message: "Payment required.",
    },
    BAD_GATEWAY: {
      status: 502,
      code: "BAD_GATEWAY",
      message: "Bad Gateway.",
    },
  };
  console.log(error);
  return (
    errorMap[error.status] || {
      status: 500,
      code: "UNKNOWN_ERROR",
      message: "Something went wrong.",
    }
  );
};
