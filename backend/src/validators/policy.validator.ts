import { z } from "zod";

export const calculatePolicySchema = z.object({
  policy_id: z.number().int().positive(),
  dob: z.string().refine((val) => {
    return !isNaN(Date.parse(val));
  }, "Invalid DOB format"),
  premium_amount: z.number().positive(),
  payment_frequency: z.enum(["MONTHLY", "YEARLY"]),
});
