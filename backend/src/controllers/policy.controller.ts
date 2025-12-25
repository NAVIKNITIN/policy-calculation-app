import { Request, Response } from "express";
import pool from "../config/db";
import { calculateAge } from "../utils/age.utils";
import { calculatePolicySchema } from "../validators/policy.validator";
import { calculatePremiumService } from "../services/policy.service";

export const getPolicies = async (_req: Request, res: Response) => {
  try {
    const result = await pool.query("SELECT * FROM policies ORDER BY id DESC");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error("Error fetching policies:", err);
    res.status(500).json({ message: "Failed to fetch policies" });
  }
};

export const createPolicy = async (req: any, res: any) => {
  try {
    const { name, min_age, max_age, base_premium } = req.body;

    const result = await pool.query(
      `
      INSERT INTO policies (name, min_age, max_age, base_premium)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
      [name, min_age, max_age, base_premium]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating policy:", err);
    res.status(500).json({ message: "Failed to create policy" });
  }
};

export const getPolicyById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM policies WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Policy not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching policy:", err);
    res.status(500).json({ message: "Failed to fetch policy" });
  }
};

export const updatePolicy = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, min_age, max_age, base_premium } = req.body;

    const result = await pool.query(
      `
      UPDATE policies
      SET name = $1,
          min_age = $2,
          max_age = $3,
          base_premium = $4
      WHERE id = $5
      RETURNING *
      `,
      [name, min_age, max_age, base_premium, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Policy not found" });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Error updating policy:", err);
    res.status(500).json({ message: "Failed to update policy" });
  }
};
export const deletePolicy = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM policies WHERE id = $1 RETURNING *",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Policy not found" });
    }

    res.status(200).json({ message: "Policy deleted successfully" });
  } catch (err) {
    console.error("Error deleting policy:", err);
    res.status(500).json({ message: "Failed to delete policy" });
  }
};

export const calculatePremium = async (req: any, res: any) => {
  try {
    const parsed = calculatePolicySchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        message: "Validation failed",
        errors: parsed.error,
      });
    }

    const result = await calculatePremiumService(parsed.data);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ message: err.message });
  }
};