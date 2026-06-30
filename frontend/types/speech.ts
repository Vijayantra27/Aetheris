export interface SpeechResponse {
  transcript: string;
}

export interface VoiceState {
  listening: boolean;

  speaking: boolean;
}