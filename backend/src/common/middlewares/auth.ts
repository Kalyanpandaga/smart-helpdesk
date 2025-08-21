import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { User } from "../../modules/auth/auth.model";
import { UnauthorizedError } from "../utils/errors";

interface JwtPayload {
  id: string;
  role: "admin" | "agent" | "user";
}

export const auth = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new UnauthorizedError("UNAUTHORIZED", "No token provided");
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET!
    ) as JwtPayload;

    const user = await User.findById(decoded.id);
    if (!user) {
      throw new UnauthorizedError("UNAUTHORIZED", "User not found");
    }

    req.user = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
    };

    next();
  } catch (err) {
    next(new UnauthorizedError("INVALID_TOKEN", "Invalid or expired token"));
  }
};
