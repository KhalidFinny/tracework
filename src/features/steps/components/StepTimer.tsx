import { useState, useEffect, useRef } from 'react'
import { Play, Square } from 'lucide-react'
import { Button } from '../../../components/ui/button'
import type { Step } from '../types'
import { useUpdateStep } from '../hooks/useSteps'
import { cn } from '../../../lib/utils'

interface StepTimerProps {
  step: Step
  readOnly?: boolean
}

export function StepTimer({ step, readOnly = false }: StepTimerProps) {
  const updateStep = useUpdateStep()
  const [isRunning, setIsRunning] = useState(false)
  const [elapsed, setElapsed] = useState(step.duration || 0)
  const startTimeRef = useRef<number | null>(null)
  
  // Sync local state with prop changes
  useEffect(() => {
    if (!isRunning) {
      setElapsed(step.duration || 0)
    }
  }, [step.duration, isRunning])

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    
    if (isRunning) {
      startTimeRef.current = Date.now() - elapsed
      interval = setInterval(() => {
        setElapsed(Date.now() - (startTimeRef.current || 0))
      }, 100)
    }

    return () => clearInterval(interval)
  }, [isRunning])

  const handleStart = () => {
    if (readOnly) return
    setIsRunning(true)
    updateStep.mutate({
      ...step,
      startTime: Date.now(),
    })
  }

  const handleStop = () => {
    if (readOnly) return
    setIsRunning(false)
    updateStep.mutate({
      ...step,
      endTime: Date.now(),
      duration: elapsed,
    })
  }

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }

  return (
    <div className="flex items-center gap-3">
      <div className={cn(
        "font-mono text-lg font-medium w-[80px] text-right transition-colors",
        isRunning ? "text-primary" : "text-muted-foreground"
      )}>
        {formatTime(elapsed)}
      </div>
      
      {!readOnly && (
        <>
          {isRunning ? (
            <Button 
              size="icon" 
              variant="destructive" 
              className="h-8 w-8 rounded-full animate-pulse"
              onClick={handleStop}
            >
              <Square className="h-3 w-3 fill-current" />
            </Button>
          ) : (
            <Button 
              size="icon" 
              variant="outline" 
              className="h-8 w-8 rounded-full border-primary/20 hover:border-primary hover:bg-primary/5"
              onClick={handleStart}
            >
              <Play className="h-3 w-3 ml-0.5 fill-primary text-primary" />
            </Button>
          )}
        </>
      )}
    </div>
  )
}
