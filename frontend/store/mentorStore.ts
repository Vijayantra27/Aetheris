import { create } from "zustand";

interface MentorState {
  speaking: boolean;
  currentMessage: string;

  startSpeaking: () => void;
  stopSpeaking: () => void;
  setMessage: (message: string) => void;
}

const useMentorStore = create<MentorState>((set) => ({
  speaking: false,
  currentMessage: "",

  startSpeaking: () =>
    set({
      speaking: true,
    }),

  stopSpeaking: () =>
    set({
      speaking: false,
    }),

  setMessage: (message) =>
    set({
      currentMessage: message,
    }),
}));

export default useMentorStore;