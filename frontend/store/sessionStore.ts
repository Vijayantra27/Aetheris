import { create } from "zustand";

interface SessionState {
  active: boolean;

  start: () => void;
  end: () => void;
}

const useSessionStore = create<SessionState>((set) => ({
  active: false,

  start: () =>
    set({
      active: true,
    }),

  end: () =>
    set({
      active: false,
    }),
}));

export default useSessionStore;