import { create } from "zustand";

interface SpeechState {
  transcript: string;

  setTranscript: (text: string) => void;

  clearTranscript: () => void;
}

const useSpeechStore = create<SpeechState>((set) => ({
  transcript: "",

  setTranscript: (text) =>
    set({
      transcript: text,
    }),

  clearTranscript: () =>
    set({
      transcript: "",
    }),
}));

export default useSpeechStore;