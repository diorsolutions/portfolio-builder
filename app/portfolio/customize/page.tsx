import { requireAuth } from "@/lib/auth"
import { PortfolioCustomizer } from "@/components/portfolio/portfolio-customizer"
import { Suspense } from "react"

export default async function PortfolioCustomizePage() {
  await requireAuth()

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">Loading customizer...</div>
      }
    >
      <PortfolioCustomizer />
    </Suspense>
  )
}
