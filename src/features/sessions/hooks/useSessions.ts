import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { db } from '../../../lib/db';
import type { Session } from '../types';
import { v4 as uuidv4 } from 'uuid';

export function useSessionsQuery() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: () => db.sessions.orderBy('createdAt').reverse().toArray(),
  });
}

export function useSessionQuery(id: string) {
  return useQuery({
    queryKey: ['sessions', id],
    queryFn: () => db.sessions.get(id),
    enabled: !!id,
  });
}

export function useCreateSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (session: Omit<Session, 'id' | 'createdAt' | 'totalDuration'>) => {
      const newSession: Session = {
        id: uuidv4(),
        createdAt: Date.now(),
        totalDuration: 0,
        ...session,
      };
      await db.sessions.add(newSession);
      return newSession;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}

export function useDeleteSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await db.sessions.delete(id);
      await db.steps.where('sessionId').equals(id).delete();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}

export function useDuplicateSession() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (originalSessionId: string) => {
      const originalSession = await db.sessions.get(originalSessionId);
      if (!originalSession) throw new Error('Session not found');

      const steps = await db.steps.where('sessionId').equals(originalSessionId).toArray();

      const newSessionId = uuidv4();
      const newSession: Session = {
        ...originalSession,
        id: newSessionId,
        title: `${originalSession.title} (Copy)`,
        createdAt: Date.now(),
        totalDuration: 0,
      };

      const newSteps = steps.map(step => ({
        ...step,
        id: uuidv4(),
        sessionId: newSessionId,
        startTime: undefined,
        endTime: undefined,
        duration: 0,
      }));

      await db.transaction('rw', db.sessions, db.steps, async () => {
        await db.sessions.add(newSession);
        await db.steps.bulkAdd(newSteps);
      });

      return newSessionId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}
