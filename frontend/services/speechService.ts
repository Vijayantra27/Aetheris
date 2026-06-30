import api from "./api";

export async function speechToText(
  audio: File
) {
  const formData = new FormData();

  formData.append("audio", audio);

  const response = await api.post(
    "/voice/speech-to-text",
    formData
  );

  return response.data;
}

export async function textToSpeech(
  text: string
) {
  const response = await api.post(
    "/voice/text-to-speech",
    {
      text,
    }
  );

  return response.data;
}