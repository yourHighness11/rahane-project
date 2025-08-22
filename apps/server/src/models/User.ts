import { Schema, model } from "mongoose";

export type Role = "ADMIN" | "EDITOR" | "VIEWER";

const UserSchema = new Schema({
  email: { type: String, unique: true, index: true, required: true },
  passwordHash: { type: String, required: true },
  role: {
    type: String,
    enum: ["ADMIN", "EDITOR", "VIEWER"],
    default: "VIEWER",
  },
  createdAt: { type: Date, default: Date.now },
});

export default model("User", UserSchema);
