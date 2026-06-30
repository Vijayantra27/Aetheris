import axiosInstance from "./axios";

export async function fetcher(
  url: string
) {
  const response =
    await axiosInstance.get(url);

  return response.data;
}