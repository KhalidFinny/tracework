export interface Session {
  id: string;
  title: string;
  description?: string;
  createdAt: number;
  totalDuration: number; // computed from steps
}
