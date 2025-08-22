import { Schema, model, Types } from "mongoose";

const PostSchema = new Schema({
  title: { type: String, required: true },
  body: { type: String, required: true },
  authorId: { type: Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now },
});

export default model("Post", PostSchema);
