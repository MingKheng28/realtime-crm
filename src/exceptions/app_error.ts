export class AppError extends Error {
  public readonly status_code: number;

  public readonly errors: unknown;

  constructor(
    message: string,
    status_code = 500,
    errors: unknown = null,
  ) {
    super(message);

    this.status_code = status_code;
    this.errors = errors;

    Error.captureStackTrace(this, this.constructor);
  }
}