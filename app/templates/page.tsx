import { requireAuth } from "@/lib/auth"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { TemplateGallery } from "@/components/templates/template-gallery"

export default async function TemplatesPage() {
  await requireAuth()

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground font-[var(--font-playfair)]">Portfolio Templates</h1>
            <p className="text-muted-foreground mt-2">Choose a template that best represents your professional style</p>
          </div>
          <TemplateGallery />
        </div>
      </div>
    </div>
  )
}
