import { createFileRoute } from '@tanstack/react-router'
import { Pricing } from '@/components/apps/Pricing'

export const Route = createFileRoute('/desktop/pricing')({
  component: PricingRoute,
})

function PricingRoute() {
  return (
    <div className="min-h-screen">
      <Pricing />
    </div>
  )
}
