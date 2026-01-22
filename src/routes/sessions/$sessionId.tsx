import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, Clock, Calendar } from 'lucide-react'
import { format } from 'date-fns'
import { useSessionQuery } from '../../features/sessions/hooks/useSessions'
import { useStepsQuery } from '../../features/steps/hooks/useSteps'
import { StepForm } from '../../features/steps/components/StepForm'
import { StepList } from '../../features/steps/components/StepList'
import { SessionMetrics } from '../../features/metrics/components/SessionMetrics'
import { Button } from '../../components/ui/button'

export const Route = createFileRoute('/sessions/$sessionId')({
  component: SessionDetail,
})

function SessionDetail() {
  const { sessionId } = Route.useParams()
  const { data: session, isLoading: sessionLoading } = useSessionQuery(sessionId)
  const { data: steps, isLoading: stepsLoading } = useStepsQuery(sessionId)

  if (sessionLoading || stepsLoading) {
    return <div className="p-8 text-center text-muted-foreground">Loading session...</div>
  }

  if (!session) {
    return (
      <div className="p-8 text-center space-y-4">
        <h2 className="text-xl font-semibold">Session not found</h2>
        <Button asChild>
          <Link to="/">Back to Sessions</Link>
        </Button>
      </div>
    )
  }

  const formatTotalTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)
    return `${minutes}m ${seconds}s`
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="space-y-6">
        <Link 
          to="/" 
          className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Sessions
        </Link>
        
        <div className="space-y-4 border-b pb-6">
          <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold tracking-tight">{session.title}</h1>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary rounded-full text-secondary-foreground text-sm font-medium">
              <Clock className="w-4 h-4" />
              <span>{formatTotalTime(session.totalDuration)}</span>
            </div>
          </div>
          
          {session.description && (
            <p className="text-muted-foreground leading-relaxed max-w-2xl">
              {session.description}
            </p>
          )}

          <div className="flex gap-6 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {format(session.createdAt, 'MMMM d, yyyy')}
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {format(session.createdAt, 'h:mm a')}
            </div>
          </div>
        </div>
      </div>

      {/* Steps Section */}
      <div className="space-y-6">
        <SessionMetrics steps={steps || []} />

        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Workflow Steps</h2>
          <span className="text-sm text-muted-foreground">
            {steps?.length || 0} steps
          </span>
        </div>

        <StepList steps={steps || []} />
        
        <div className="pt-4">
          <StepForm sessionId={sessionId} />
        </div>
      </div>
    </div>
  )
}
