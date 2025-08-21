export class AppError extends Error {
  statusCode: number;
  errorCode: string;

  constructor(statusCode: number, errorCode: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export class BadRequestError extends AppError {
  constructor(errorCode: string, message: string) {
    super(400, errorCode, message);
  }
}

export class UnauthorizedError extends AppError {
  constructor(errorCode: string, message: string) {
    super(401, errorCode, message);
  }
}

export class NotFoundError extends AppError {
  constructor(errorCode: string, message: string) {
    super(404, errorCode, message);
  }
}

export class ForbiddenError extends AppError {
  constructor(errorCode: string, message: string) {
    super(403, errorCode, message);
  }
}
