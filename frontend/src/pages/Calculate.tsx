import { useEffect, useState } from "react";
import { getPolicies, calculatePolicy } from "../api/policy.api";

export default function Calculate() {
  const [policies, setPolicies] = useState<any[]>([]);
  const [policyId, setPolicyId] = useState("");
  const [dob, setDob] = useState("");
  const [premiumAmount, setPremiumAmount] = useState("");
  const [frequency, setFrequency] = useState("YEARLY");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getPolicies().then((res) => setPolicies(res.data));
  }, []);

  const isValid = policyId && dob && Number(premiumAmount) > 0 && frequency;

  const handleCalculate = async () => {
    setError("");
    setResult(null);

    if (!isValid) {
      setError("Please fill all required fields correctly");
      return;
    }

    try {
      const res = await calculatePolicy({
        policy_id: Number(policyId),
        dob,
        premium_amount: Number(premiumAmount),
        payment_frequency: frequency,
      });

      setResult(res.data);
    } catch (err: any) {
      setError(
        err.response?.data?.errors?.message
          ? "Premium amount must be greater than 0"
          : "Calculation failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center py-10 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          Policy Calculation
        </h2>

        {/* Error */}
        {error && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2">
            {error}
          </div>
        )}

        {/* Form */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Policy */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Select Policy *
            </label>
            <select
              className="w-full border rounded-md px-3 py-2"
              value={policyId}
              onChange={(e) => setPolicyId(e.target.value)}
            >
              <option value="">-- Select --</option>
              {policies.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* DOB */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Date of Birth *
            </label>
            <input
              type="date"
              className="w-full border rounded-md px-3 py-2"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
            />
          </div>

          {/* Premium */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Premium Amount *
            </label>
            <input
              type="number"
              min={1}
              placeholder="e.g. 15000"
              className={`w-full border rounded-md px-3 py-2 ${
                premiumAmount && Number(premiumAmount) <= 0
                  ? "border-red-500"
                  : ""
              }`}
              value={premiumAmount}
              onChange={(e) => setPremiumAmount(e.target.value)}
            />
          </div>

          {/* Frequency */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Payment Frequency *
            </label>
            <select
              className="w-full border rounded-md px-3 py-2"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
            >
              <option value="YEARLY">Yearly</option>
              <option value="MONTHLY">Monthly</option>
            </select>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleCalculate}
          disabled={!isValid}
          className={`mt-6 w-full py-3 rounded-md font-semibold text-white transition
            ${
              isValid
                ? "bg-teal-600 hover:bg-teal-500"
                : "bg-gray-400 cursor-not-allowed"
            }`}
        >
          Calculate
        </button>

        {/* Result */}
        {result && (
          <>
            <h3 className="mt-8 text-lg font-semibold">Illustration</h3>
            <div className="overflow-x-auto mt-3">
              <table className="w-full border text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-2 py-1">Year</th>
                    <th className="border px-2 py-1">Age</th>
                    <th className="border px-2 py-1">Annual Premium</th>
                    <th className="border px-2 py-1">Total Paid</th>
                    <th className="border px-2 py-1">Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {result.illustration.map((row: any) => (
                    <tr key={row.year}>
                      <td className="border px-2 py-1">{row.year}</td>
                      <td className="border px-2 py-1">{row.age}</td>
                      <td className="border px-2 py-1">{row.annual_premium}</td>
                      <td className="border px-2 py-1">
                        {row.total_premium_paid}
                      </td>
                      <td className="border px-2 py-1">
                        {row.projected_benefit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
