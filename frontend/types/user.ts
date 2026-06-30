export interface User {
  id: string;

  name: string;

  email: string;

  progress: number;

  lessonsCompleted: number;

  joinedAt: string;
}

export interface UserProgress {
  totalLessons: number;

  completedLessons: number;

  quizzesCompleted: number;

  streak: number;
}