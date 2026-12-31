import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";
import cors from "cors";
import noteRoutes from "./routes/noteRoutes.js";
import rateLimiter from "./middleware/rateLimiter.js";
import path from "node:path";

const app = express();
const PORT = process.env.PORT || 5000;

app.set("trust proxy", 1);

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
    }),
  );
}

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});
app.use("/api/notes", rateLimiter, noteRoutes);

if (process.env.NODE_ENV === "production") {
  const frontendDist = path.join(process.cwd(), "../frontend/dist");
  app.use(express.static(frontendDist));

  app.get("/{*splat}", (_req, res) => {
    res.sendFile(path.join(frontendDist, "index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Kard server running on http://localhost:${PORT}`);
  });
});
