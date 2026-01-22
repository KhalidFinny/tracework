import { useState } from 'react'
import { Plus, Link as LinkIcon, FileText, MousePointer2 } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { useCreateStep } from '../hooks/useSteps'
import type { StepType } from '../types'
import { cn } from '../../../lib/utils'

interface StepFormProps {
  sessionId: string
}

export function StepForm({ sessionId }: StepFormProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [name, setName] = useState('')
  const [type, setType] = useState<StepType>('manual')
  const [url, setUrl] = useState('')
  const createStep = useCreateStep()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    await createStep.mutateAsync({
      sessionId,
      name,
      type,
      url: type === 'link' ? url : undefined
    })

    setName('')
    setUrl('')
    setType('manual')
    setIsExpanded(false)
  }

  if (!isExpanded) {
    return (
      <Button 
        variant="outline" 
        className="w-full border-dashed py-6 text-muted-foreground hover:text-primary hover:border-primary/50"
        onClick={() => setIsExpanded(true)}
      >
        <Plus className="mr-2 h-4 w-4" />
        Add Next Step
      </Button>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="border rounded-lg p-4 bg-muted/30 space-y-4 animate-in fade-in slide-in-from-top-2">
      <div className="space-y-3">
        <div className="flex gap-2">
          <Input 
            placeholder="What needs to be done?" 
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1"
            autoFocus
          />
        </div>
        
        <div className="flex gap-2">
          <div className="flex p-1 bg-muted rounded-md border">
            <button
              type="button"
              onClick={() => setType('manual')}
              className={cn(
                "p-2 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5",
                type === 'manual' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <MousePointer2 className="w-3.5 h-3.5" />
              Manual
            </button>
            <button
              type="button"
              onClick={() => setType('link')}
              className={cn(
                "p-2 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5",
                type === 'link' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <LinkIcon className="w-3.5 h-3.5" />
              Link
            </button>
            <button
              type="button"
              onClick={() => setType('note')}
              className={cn(
                "p-2 rounded-sm text-xs font-medium transition-all flex items-center gap-1.5",
                type === 'note' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <FileText className="w-3.5 h-3.5" />
              Note
            </button>
          </div>

          {type === 'link' && (
            <Input 
              placeholder="https://" 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1"
            />
          )}

          <div className="flex-1 flex justify-end gap-2">
            <Button 
              type="button" 
              variant="ghost" 
              size="sm"
              onClick={() => setIsExpanded(false)}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              size="sm"
              disabled={!name.trim() || createStep.isPending}
            >
              Add Step
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}
