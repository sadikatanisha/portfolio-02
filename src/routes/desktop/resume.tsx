import { createFileRoute } from '@tanstack/react-router'
import { Resume } from '@/components/apps/Resume'

export const Route = createFileRoute('/desktop/resume')({
  component: ResumeRoute,
})

function ResumeRoute() {
  return (
    <div className="min-h-screen">
      <Resume />
    </div>
  )
}
