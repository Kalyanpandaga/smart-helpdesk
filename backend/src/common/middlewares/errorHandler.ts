import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/errors";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      statusCode: err.statusCode,
      errorCode: err.errorCode,
      errorMessage: err.message,
    });
  }

  console.error("Unhandled Error:", err);

  res.status(500).json({
    statusCode: 500,
    errorCode: "INTERNAL_ERROR",
    errorMessage: err.message || "Internal Server Error",
  });
};
