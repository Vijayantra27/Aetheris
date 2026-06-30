import { create } from "zustand";

interface UserState {
  name: string;
  email: string;
  progress: number;

  setUser: (
    name: string,
    email: string
  ) => void;

  setProgress: (
    progress: number
  ) => void;
}

const useUserStore = create<UserState>((set) => ({
  name: "",
  email: "",
  progress: 0,

  setUser: (name, email) =>
    set({
      name,
      email,
    }),

  setProgress: (progress) =>
    set({
      progress,
    }),
}));

export default useUserStore;