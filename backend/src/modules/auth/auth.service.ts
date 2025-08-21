import { User } from "./auth.model";
import { IRegisterInput, ILoginInput, IAuthResponse } from "./auth.types";
import { BadRequestError, UnauthorizedError } from "../../common/utils/errors";
import jwt from "jsonwebtoken";

export class AuthService {
  static async register(data: IRegisterInput): Promise<IAuthResponse> {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
      throw new BadRequestError("EMAIL_EXISTS", "Email already registered");
    }

    const user = new User(data);
    await user.save();

    const accessToken = user.generateJWT("access");
    const refreshToken = user.generateJWT("refresh");

    return { user, accessToken, refreshToken };
  }

  static async login(data: ILoginInput): Promise<IAuthResponse> {
    const user = await User.findOne({ email: data.email });
    if (!user) {
      throw new UnauthorizedError(
        "INVALID_CREDENTIALS",
        "Invalid email or password"
      );
    }

    const isValid = await user.validatePassword(data.password);
    if (!isValid) {
      throw new UnauthorizedError(
        "INVALID_CREDENTIALS",
        "Invalid email or password"
      );
    }

    const accessToken = user.generateJWT("access");
    const refreshToken = user.generateJWT("refresh");

    return { user, accessToken, refreshToken };
  }

  static async refresh(token: string): Promise<IAuthResponse> {
    try {
      const payload = jwt.verify(token, process.env.JWT_REFRESH_SECRET!) as any;
      const user = await User.findById(payload.id);
      if (!user) throw new Error();

      const accessToken = user.generateJWT("access");
      return { user, accessToken, refreshToken: token };
    } catch {
      throw new UnauthorizedError(
        "INVALID_REFRESH_TOKEN",
        "Invalid refresh token"
      );
    }
  }
}
