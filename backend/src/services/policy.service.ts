import { findPolicyById } from "../models/policy.model";
import { calculateAge } from "../utils/age.utils";

export const calculatePremiumService = async ({
  policy_id,
  dob,
  premium_amount,
  payment_frequency,
}: any) => {
  const policy = await findPolicyById(policy_id);

  if (!policy) {
    throw new Error("Policy not found");
  }

  const age = calculateAge(dob);

  if (age < policy.min_age || age > policy.max_age) {
    throw new Error("Age not eligible");
  }

  let ageMultiplier = 1;
  if (age > 30 && age <= 45) ageMultiplier = 1.2;
  if (age > 45) ageMultiplier = 1.5;

  const frequencyMultiplier =
    payment_frequency === "MONTHLY" ? 1.05 : 1;

  const annualPremium =
    Number(policy.base_premium) *
    ageMultiplier *
    frequencyMultiplier;

  const policyTerm = 10;
  let totalPremiumPaid = 0;
  let benefit = 0;

  const illustration = [];

  for (let year = 1; year <= policyTerm; year++) {
    totalPremiumPaid += annualPremium;
    benefit = totalPremiumPaid * Math.pow(1.05, year);

    illustration.push({
      year,
      age: age + year - 1,
      annual_premium: Math.round(annualPremium),
      total_premium_paid: Math.round(totalPremiumPaid),
      projected_benefit: Math.round(benefit),
    });
  }

  return {
    policy_name: policy.name,
    start_age: age,
    payment_frequency,
    illustration,
  };
};

