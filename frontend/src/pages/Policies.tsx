import { useEffect, useState } from "react";
import { getPolicies } from "../api/policy.api";

export default function Policies() {
  const [policies, setPolicies] = useState<any[]>([]);

  useEffect(() => {
    getPolicies().then((res) => setPolicies(res.data));
  }, []);

  return (
    <div>
      <h2>Policies</h2>
      <ul>
        {policies.map((p) => (
          <li key={p.id}>
            {p.name} | Base Premium: {p.base_premium}
          </li>
        ))}
      </ul>
    </div>
  );
}
