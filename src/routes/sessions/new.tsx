import { createFileRoute } from '@tanstack/react-router'
import { SessionForm } from '../../features/sessions/components/SessionForm'

export const Route = createFileRoute('/sessions/new')({
  component: NewSession,
})

function NewSession() {
  return <SessionForm />
}
