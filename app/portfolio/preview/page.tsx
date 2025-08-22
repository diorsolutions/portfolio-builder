import { requireAuth } from "@/lib/auth"
import { TemplatePreview } from "@/components/portfolio/template-preview"
import { Suspense } from "react"

export default async function PortfolioPreviewPage() {
  await requireAuth()

  return (
    <Suspense
      fallback={<div className="min-h-screen bg-background flex items-center justify-center">Loading preview...</div>}
    >
      <TemplatePreview />
    </Suspense>
  )
}
