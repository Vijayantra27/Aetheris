import api from "./api";

export async function createSession(
  topic: string
) {
  const response = await api.post(
    "/session/create",
    {
      topic,
    }
  );

  return response.data;
}

export async function pauseSession() {
  const response = await api.post(
    "/session/pause"
  );

  return response.data;
}

export async function endSession() {
  const response = await api.post(
    "/session/end"
  );

  return response.data;
}