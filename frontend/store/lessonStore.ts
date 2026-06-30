import { create } from "zustand";

interface LessonState {
  topic: string;
  lesson: string;

  setTopic: (topic: string) => void;
  setLesson: (lesson: string) => void;
}

const useLessonStore = create<LessonState>((set) => ({
  topic: "",
  lesson: "",

  setTopic: (topic) =>
    set({
      topic,
    }),

  setLesson: (lesson) =>
    set({
      lesson,
    }),
}));

export default useLessonStore;