import api from "./api";

export async function startMentor(
  topic: string
) {
  const response = await api.post(
    "/mentor/start",
    {
      topic,
    }
  );

  return response.data;
}

export async function askDoubt(
  question: string
) {
  const response = await api.post(
    "/mentor/doubt",
    {
      question,
    }
  );

  return response.data;
}

export async function resumeLesson() {
  const response = await api.post(
    "/mentor/resume"
  );

  return response.data;
}