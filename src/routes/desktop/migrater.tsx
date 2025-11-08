import { createFileRoute } from '@tanstack/react-router'
import { Migrater } from '@/components/apps/Migrater'

export const Route = createFileRoute('/desktop/migrater')({
  component: MigraterRoute,
})

function MigraterRoute() {
  return (
    <div className="min-h-screen">
      <Migrater />
    </div>
  )
}
