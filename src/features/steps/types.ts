export type StepType = 'manual' | 'link' | 'note';

export interface Step {
  id: string;
  sessionId: string;
  order: number;
  name: string;
  type: StepType;
  url?: string;
  startTime?: number;
  endTime?: number;
  duration: number; // computed in milliseconds
}
