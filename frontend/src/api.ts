import type { PatientData } from "./types";

const apiUrl = import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000";

export const predictMalaria = async (data: PatientData) => {
  const res = await fetch(`${apiUrl}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("API error");

  return res.json();
};