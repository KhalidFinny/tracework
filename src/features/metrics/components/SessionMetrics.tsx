import type { Step } from '../../steps/types'
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/card'
import { Clock, Timer, Award } from 'lucide-react'

interface SessionMetricsProps {
  steps: Step[]
}

export function SessionMetrics({ steps }: SessionMetricsProps) {
  if (!steps || steps.length === 0) return null

  // Calculate metrics
  const totalDuration = steps.reduce((acc, step) => acc + (step.duration || 0), 0)
  const sortedSteps = [...steps].sort((a, b) => (b.duration || 0) - (a.duration || 0))
  const longestStep = sortedSteps[0]
  const averageDuration = Math.round(totalDuration / steps.length)

  const formatDuration = (ms: number) => {
    if (ms < 1000) return '< 1s'
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`
    return `${seconds}s`
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="bg-muted/10 border-muted">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Active Time</CardTitle>
          <Clock className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatDuration(totalDuration)}</div>
          <p className="text-xs text-muted-foreground">
            Across {steps.length} steps
          </p>
        </CardContent>
      </Card>

      <Card className="bg-muted/10 border-muted">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Longest Step</CardTitle>
          <Award className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold truncate" title={longestStep.name}>
            {formatDuration(longestStep.duration || 0)}
          </div>
          <p className="text-xs text-muted-foreground truncate">
            {longestStep.name}
          </p>
        </CardContent>
      </Card>

      <Card className="bg-muted/10 border-muted">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average Step Time</CardTitle>
          <Timer className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatDuration(averageDuration)}</div>
          <p className="text-xs text-muted-foreground">
            Per completed step
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
