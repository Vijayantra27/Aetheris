import api from "./api";

export async function getProfile() {
  const response = await api.get(
    "/user/profile"
  );

  return response.data;
}

export async function updateProfile(
  data: object
) {
  const response = await api.put(
    "/user/profile",
    data
  );

  return response.data;
}

export async function getProgress() {
  const response = await api.get(
    "/user/progress"
  );

  return response.data;
}