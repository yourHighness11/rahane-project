import "dotenv/config";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import { connect } from "./db/connect";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/users.routes";
import contentRoutes from "./routes/content.routes";
import logRoutes from "./routes/logs.routes";

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/content", contentRoutes);
app.use("/logs", logRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ message: "Server is healthy" });
});

const { PORT = 4000, MONGO_URI = "" } = process.env;

connect(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log(`API on http://localhost:${PORT}`));
});
