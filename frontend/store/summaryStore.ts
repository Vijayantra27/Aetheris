import { create } from "zustand";

interface SummaryState {
  summary: string;

  setSummary: (summary: string) => void;
}

const useSummaryStore = create<SummaryState>((set) => ({
  summary: "",

  setSummary: (summary) =>
    set({
      summary,
    }),
}));

export default useSummaryStore;