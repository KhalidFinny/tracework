import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { db } from '../../../lib/db';
import type { Step, StepType } from '../types';
import { v4 as uuidv4 } from 'uuid';

export function useStepsQuery(sessionId: string) {
  return useQuery({
    queryKey: ['steps', sessionId],
    queryFn: () => db.steps.where('sessionId').equals(sessionId).sortBy('order'),
    enabled: !!sessionId,
  });
}

export function useCreateStep() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ sessionId, name, type, url }: { sessionId: string; name: string; type: StepType; url?: string }) => {
      const count = await db.steps.where('sessionId').equals(sessionId).count();
      const newStep: Step = {
        id: uuidv4(),
        sessionId,
        order: count,
        name,
        type,
        url,
        duration: 0,
      };
      await db.steps.add(newStep);
      return newStep;
    },
    onSuccess: (_, { sessionId }) => {
      queryClient.invalidateQueries({ queryKey: ['steps', sessionId] });
    },
  });
}

export function useUpdateStep() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (step: Step) => {
      await db.steps.put(step);
      
      // Update session total duration
      const steps = await db.steps.where('sessionId').equals(step.sessionId).toArray();
      const totalDuration = steps.reduce((acc, s) => acc + (s.duration || 0), 0);
      await db.sessions.update(step.sessionId, { totalDuration });
    },
    onSuccess: (_, step) => {
      queryClient.invalidateQueries({ queryKey: ['steps', step.sessionId] });
      queryClient.invalidateQueries({ queryKey: ['sessions', step.sessionId] });
      queryClient.invalidateQueries({ queryKey: ['sessions'] }); // Update list total duration
    },
  });
}

export function useDeleteStep() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (step: Step) => {
      await db.steps.delete(step.id);
      
      // Update session total duration
      const steps = await db.steps.where('sessionId').equals(step.sessionId).toArray();
      const totalDuration = steps.reduce((acc, s) => acc + (s.duration || 0), 0);
      await db.sessions.update(step.sessionId, { totalDuration });
    },
    onSuccess: (_, step) => {
      queryClient.invalidateQueries({ queryKey: ['steps', step.sessionId] });
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}
