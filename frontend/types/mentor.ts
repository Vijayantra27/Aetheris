export interface MentorMessage {
  role: "mentor" | "student";

  message: string;

  timestamp: string;
}

export interface MentorSession {
  id: string;

  topic: string;

  active: boolean;

  messages: MentorMessage[];
}