import { Link } from "@tanstack/react-router"
import { format } from "date-fns"
import { Copy, Clock, Calendar } from "lucide-react" 
import type { Session } from "../types"
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "../../../components/ui/card"
import { Button } from "../../../components/ui/button"
import { useDuplicateSession } from "../hooks/useSessions"
import { useNavigate } from "@tanstack/react-router"

interface SessionCardProps {
  session: Session
}

export function SessionCard({ session }: SessionCardProps) {
  const duplicateSession = useDuplicateSession()
  const navigate = useNavigate()

  const handleDuplicate = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const newId = await duplicateSession.mutateAsync(session.id)
    navigate({ to: '/sessions/$sessionId', params: { sessionId: newId } })
  }

  const formatDuration = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`
    if (minutes > 0) return `${minutes}m ${seconds % 60}s`
    return `${seconds}s`
  }

  return (
    <Link to="/sessions/$sessionId" params={{ sessionId: session.id }} className="block group">
      <Card className="h-full transition-all hover:border-primary/50 hover:shadow-md">
        <CardHeader className="pb-4">
          <div className="flex justify-between items-start">
            <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-1">
              {session.title}
            </CardTitle>
          </div>
          <CardDescription className="line-clamp-2 min-h-[40px]">
            {session.description || "No description provided"}
          </CardDescription>
        </CardHeader>
        <CardFooter className="text-sm text-muted-foreground flex justify-between items-center pt-0 pb-4 px-6 border-t bg-muted/20 mt-auto">
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>{format(session.createdAt, "MMM d, yyyy")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                <span>{formatDuration(session.totalDuration)}</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={handleDuplicate}
              title="Duplicate Session"
            >
              <Copy className="w-4 h-4" />
            </Button>
        </CardFooter>
      </Card>
    </Link>
  )
}
