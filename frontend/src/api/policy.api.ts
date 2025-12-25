import api from "./axios";

export const getPolicies = () => api.get("/policies");
export const calculatePolicy = (data: any) =>
  api.post("/policies/calculate", data);
