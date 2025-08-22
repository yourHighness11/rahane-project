import { Schema, model } from "mongoose";

const LogSchema = new Schema({
  actor: { type: String }, // email or system
  action: { type: String, required: true },
  target: { type: String },
  meta: { type: Object },
  at: { type: Date, default: Date.now },
});

export default model("Log", LogSchema);
