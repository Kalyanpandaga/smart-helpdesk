import { IUser } from "./auth.model";

export interface IRegisterInput {
  name: string;
  email: string;
  password: string;
  role: "admin" | "agent" | "user";
}

export interface ILoginInput {
  email: string;
  password: string;
}

export interface IAuthResponse {
  user: IUser;
  accessToken: string;
  refreshToken?: string;
}
