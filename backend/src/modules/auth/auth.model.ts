import mongoose from "mongoose";
import { Document, Types, Schema } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { JWT_ACCESS_SECRET, JWT_REFRESH_SECRET } from "../../config/env";

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  role: "admin" | "agent" | "user";
  validatePassword: (password: string) => Promise<boolean>;
  generateJWT: (type: "access" | "refresh") => string;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "agent", "user"], default: "user" },
  },
  { timestamps: true }
);

// Hash password before save
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Validate password
userSchema.methods.validatePassword = async function (
  passwordInputByUser: string
) {
  return bcrypt.compare(passwordInputByUser, this.password);
};

// Generate JWT (access or refresh)
userSchema.methods.generateJWT = function (type: "access" | "refresh") {
  const payload = { id: this._id, role: this.role };
  const secret = type === "access" ? JWT_ACCESS_SECRET! : JWT_REFRESH_SECRET!;
  const expiresIn = type === "access" ? "15m" : "7d";
  return jwt.sign(payload, secret, { expiresIn });
};

export const User = mongoose.model<IUser>("User", userSchema);
