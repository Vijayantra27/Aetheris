import api from "./api";

export async function generateSummary(
  topic: string
) {
  const response = await api.post(
    "/summary/generate",
    {
      topic,
    }
  );

  return response.data;
}