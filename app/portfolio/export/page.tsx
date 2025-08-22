import { requireAuth } from "@/lib/auth"
import { PortfolioExporter } from "@/components/portfolio/portfolio-exporter"
import { Suspense } from "react"

export default async function PortfolioExportPage() {
  await requireAuth()

  return (
    <Suspense
      fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading exporter...</div>}
    >
      <PortfolioExporter />
    </Suspense>
  )
}
