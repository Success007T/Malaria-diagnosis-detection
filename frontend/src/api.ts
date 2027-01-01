import type { PatientData } from "./types";

<<<<<<< HEAD
const API_URL = import.meta.env.VITE_API_URL;

export const predictMalaria = async (data: PatientData) => {
  const res = await fetch(`${API_URL}/predict`, {
=======
const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000";

export const predictMalaria = async (data: PatientData) => {
  const res = await fetch(`${apiBaseUrl}/predict`, {
>>>>>>> frontend
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("API error");

  return res.json();
};