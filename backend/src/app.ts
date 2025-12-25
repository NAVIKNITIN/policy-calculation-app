import express from "express";
import cors from "cors";
import pool from "./config/db";
import policyRoutes from "./routes/policy.routes";
import authRoutes from "./routes/auth.routes";
import { authenticateJWT } from "./middlewares/auth.middleware";

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ADD THIS
app.use("/auth", authRoutes);
app.use("/policies", authenticateJWT, policyRoutes);

(async () => {
  try {
    await pool.query("SELECT 1");
    console.warn("✅ DB test query successful");
  } catch (err) {
    console.error("❌ DB test query failed:", err);
  }
})();


export default app;
