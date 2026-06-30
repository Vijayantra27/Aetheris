import api from "./api";

export async function generateLesson(
  topic: string
) {
  const response = await api.post(
    "/lesson/generate",
    {
      topic,
    }
  );

  return response.data;
}

export async function generateQuiz(
  topic: string
) {
  const response = await api.post(
    "/lesson/quiz",
    {
      topic,
    }
  );

  return response.data;
}

export async function generateRoadmap(
  topic: string
) {
  const response = await api.post(
    "/lesson/roadmap",
    {
      topic,
    }
  );

  return response.data;
}