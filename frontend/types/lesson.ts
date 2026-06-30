export interface LessonRequest {
  topic: string;
}

export interface LessonResponse {
  lesson: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  answer: string;
}

export interface Roadmap {
  beginner: string[];
  intermediate: string[];
  advanced: string[];
}