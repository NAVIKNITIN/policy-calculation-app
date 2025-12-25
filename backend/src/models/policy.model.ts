import pool from "../config/db";

export const findPolicyById = async (id: number) => {
  const result = await pool.query(
    "SELECT * FROM policies WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

export const getAllPolicies = async () => {
  const result = await pool.query("SELECT * FROM policies");
  return result.rows;
};
