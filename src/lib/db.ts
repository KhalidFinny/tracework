import Dexie, { type Table } from 'dexie';
import type { Session } from '../features/sessions/types';
import type { Step } from '../features/steps/types';

export class WorkflowDatabase extends Dexie {
  sessions!: Table<Session>;
  steps!: Table<Step>;

  constructor() {
    super('WorkflowTrackerDB');
    this.version(1).stores({
      sessions: 'id, createdAt',
      steps: 'id, sessionId, order'
    });
  }
}

export const db = new WorkflowDatabase();
