import { requireAuth } from "@/lib/auth"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { ProfileForm } from "@/components/profile/profile-form"

export default async function ProfilePage() {
  await requireAuth()

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground font-[var(--font-playfair)]">Edit Profile</h1>
            <p className="text-muted-foreground mt-2">Update your information to create a compelling portfolio</p>
          </div>
          <ProfileForm />
        </div>
      </div>
    </div>
  )
}
