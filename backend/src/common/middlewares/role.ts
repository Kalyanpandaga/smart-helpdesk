import { Request, Response, NextFunction } from "express";
import { ForbiddenError } from "../utils/errors";

export const hasRole = (roles: Array<"admin" | "agent" | "user">) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new ForbiddenError("FORBIDDEN", "Insufficient permissions"));
    }
    next();
  };
};
