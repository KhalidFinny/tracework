import { useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import { useCreateSession } from "../hooks/useSessions"
import { Button } from "../../../components/ui/button"
import { Input } from "../../../components/ui/input"
import { Textarea } from "../../../components/ui/textarea"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "../../../components/ui/card"
import { Loader2 } from "lucide-react"

export function SessionForm() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const createSession = useCreateSession()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return

    const newSession = await createSession.mutateAsync({
      title,
      description,
    })

    navigate({ to: "/sessions/$sessionId", params: { sessionId: newSession.id } })
  }

  return (
    <div className="max-w-xl mx-auto py-10">
      <Card>
        <CardHeader>
          <CardTitle>Create New Session</CardTitle>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="title" className="text-sm font-medium">
                Session Title
              </label>
              <Input
                id="title"
                placeholder="e.g., Monthly Report Generation"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="description" className="text-sm font-medium">
                Description (Optional)
              </label>
              <Textarea
                id="description"
                placeholder="Briefly describe what this workflow covers..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
          <CardFooter className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate({ to: "/" })}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={!title.trim() || createSession.isPending}>
              {createSession.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Session
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
