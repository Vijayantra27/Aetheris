export interface Session {
  id: string;

  topic: string;

  startedAt: string;

  endedAt?: string;

  active: boolean;
}