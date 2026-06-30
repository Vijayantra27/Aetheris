import api from "./api";

export async function login(
  email: string,
  password: string
) {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  return response.data;
}

export async function signup(
  name: string,
  email: string,
  password: string
) {
  const response = await api.post("/auth/signup", {
    name,
    email,
    password,
  });

  return response.data;
}

export async function getCurrentUser() {
  const response = await api.get("/auth/me");

  return response.data;
}