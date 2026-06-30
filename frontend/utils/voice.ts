export function browserSupportsSpeech() {
  return (
    "webkitSpeechRecognition" in window ||
    "SpeechRecognition" in window
  );
}

export function browserSupportsRecording() {
  return !!navigator.mediaDevices;
}

export async function getMicrophonePermission() {
  return await navigator.mediaDevices.getUserMedia({
    audio: true,
  });
}