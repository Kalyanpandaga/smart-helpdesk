import { IUser } from "../../modules/auth/auth.model";

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        name: string;
        email: string;
        role: IUser["role"];
      };
    }
  }
}
