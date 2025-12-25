import { Router } from "express";
import {
  getPolicies,
  getPolicyById,
  createPolicy,
  updatePolicy,
  deletePolicy,
  calculatePremium,
} from "../controllers/policy.controller";
import { authenticateJWT } from "../middlewares/auth.middleware";

const router = Router();



// 🔐 Protected routes
router.get("/",authenticateJWT, getPolicies);
router.post("/",authenticateJWT, createPolicy);
router.get("/:id",authenticateJWT, getPolicyById);
router.put("/:id",authenticateJWT, updatePolicy);
router.delete("/:id",authenticateJWT, deletePolicy);

// Protected Business logic
router.post("/calculate", authenticateJWT,calculatePremium);

export default router;
