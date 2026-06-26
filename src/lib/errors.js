/**
 * Application error classes and utilities for consistent error handling.
 *
 * Usage in API routes:
 *   import { AppError, handleApiError } from "@/lib/errors";
 *
 *   export async function GET(request) {
 *     try {
 *       // ...
 *     } catch (error) {
 *       return handleApiError(error);
 *     }
 *   }
 */

export class AppError extends Error {
  constructor(message, { statusCode = 500, code = "INTERNAL_ERROR" } = {}) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.code = code;
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Resource not found") {
    super(message, { statusCode: 404, code: "NOT_FOUND" });
    this.name = "NotFoundError";
  }
}

export class ValidationError extends AppError {
  constructor(message = "Invalid input") {
    super(message, { statusCode: 400, code: "VALIDATION_ERROR" });
    this.name = "ValidationError";
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, { statusCode: 401, code: "UNAUTHORIZED" });
    this.name = "UnauthorizedError";
  }
}

/**
 * Handles errors in API route handlers and returns a structured JSON response.
 * Logs the full error server-side while returning a safe message to the client.
 */
export function handleApiError(error) {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const code = error instanceof AppError ? error.code : "INTERNAL_ERROR";
  const message =
    error instanceof AppError ? error.message : "An unexpected error occurred";

  // Always log the full error server-side so nothing is silently swallowed
  console.error(`[LibrAspire API] ${code}:`, error);

  return Response.json({ error: { message, code } }, { status: statusCode });
}
