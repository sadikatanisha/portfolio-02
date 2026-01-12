import { createFileRoute } from '@tanstack/react-router'
import { Projects } from '@/components/apps/Projects'

export const Route = createFileRoute('/desktop/projects')({
  component: ProjectsRoute,
})

function ProjectsRoute() {
  return (
    <div className="min-h-screen">
      <Projects />
    </div>
  )
}
