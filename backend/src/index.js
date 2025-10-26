import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import morgan from "morgan";
import "./db.js";
import auth from "./routes/auth.js";
import score from "./routes/score.js";
import dashboard from "./routes/dashboard.js";
import profile from "./routes/profile.js";

dotenv.config();
const app = express();

app.use(helmet());
app.use(morgan("dev"));
app.use(
  cors({
    origin: ["http://localhost:3001", "http://localhost:5173", "http://localhost:3000"],
    credentials: true
  })
);
app.use(express.json());

app.get("/", (_req, res) => res.send("API running"));
app.get("/health", (_req, res) => res.json({ ok: true }));

app.use("/auth", auth);
app.use("/score", score);
app.use("/dashboard", dashboard);
app.use("/me", profile);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("API http://localhost:" + port));