import type { Step } from '../types'
import { StepTimer } from './StepTimer'
import { GripVertical, Link as LinkIcon, FileText, Trash2, ExternalLink } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { useDeleteStep } from '../hooks/useSteps'

interface StepListProps {
  steps: Step[]
  readOnly?: boolean
}

export function StepList({ steps, readOnly = false }: StepListProps) {
  const deleteStep = useDeleteStep()

  const handleDelete = (step: Step) => {
    if (confirm('Are you sure you want to remove this step?')) {
      deleteStep.mutate(step)
    }
  }

  if (steps.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground text-sm italic">
        No steps added yet. Start by adding a workflow step below.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {steps.map((step, index) => (
        <div 
          key={step.id}
          className="group flex items-center gap-3 p-3 bg-card rounded-lg border shadow-sm transition-all hover:shadow-md"
        >
          <div className="text-muted-foreground/30 cursor-move">
            <GripVertical className="w-5 h-5" />
          </div>
          
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            {index + 1}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-medium truncate">{step.name}</h4>
              {step.type === 'link' && <LinkIcon className="w-3 h-3 text-muted-foreground" />}
              {step.type === 'note' && <FileText className="w-3 h-3 text-muted-foreground" />}
            </div>
            {step.url && (
              <a 
                href={step.url} 
                target="_blank" 
                rel="noreferrer"
                className="text-xs text-primary hover:underline flex items-center gap-1 mt-0.5"
              >
                {step.url}
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>

          <div className="flex items-center gap-4">
            <StepTimer step={step} readOnly={readOnly} />
            
            {!readOnly && (
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleDelete(step)}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
