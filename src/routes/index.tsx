import { createFileRoute, Link } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useSessionsQuery } from '../features/sessions/hooks/useSessions'
import { SessionCard } from '../features/sessions/components/SessionCard'
import { Button } from '../components/ui/button'

export const Route = createFileRoute('/')({
  component: Index,
})

function Index() {
  const { data: sessions, isLoading } = useSessionsQuery()

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Sessions</h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your workflow sessions.
          </p>
        </div>
        <Button asChild>
          <Link to="/sessions/new">
            <Plus className="mr-2 h-4 w-4" />
            New Session
          </Link>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-48 rounded-lg border bg-muted/20 animate-pulse" />
          ))}
        </div>
      ) : sessions?.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border rounded-lg border-dashed bg-muted/10">
          <p className="text-lg font-medium text-muted-foreground mb-4">No sessions found</p>
          <Button asChild variant="secondary">
            <Link to="/sessions/new">Create your first session</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sessions?.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      )}
    </div>
  )
}
