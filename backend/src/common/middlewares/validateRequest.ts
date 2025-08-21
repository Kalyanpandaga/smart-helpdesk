import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { BadRequestError } from "../utils/errors";

export const validateRequest = (schema: z.ZodSchema<any>) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const validatedData = schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });

      req.body = validatedData.body;
      req.query = validatedData.query;
      req.params = validatedData.params;

      next();
    } catch (error: any) {
      if (error?.errors) {
        const errorMessage = error.errors
          .map((err: any) => err.message)
          .join(", ");
        next(new BadRequestError("VALIDATION_ERROR", errorMessage));
      } else {
        next(new BadRequestError("VALIDATION_ERROR", "Invalid request data"));
      }
    }
  };
};
