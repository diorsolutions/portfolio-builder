"use client"

import { MinimalDevTemplate } from "@/components/templates/minimal-dev-template"
import { CreativeArtistTemplate } from "@/components/templates/creative-artist-template"
import { BusinessProTemplate } from "@/components/templates/business-pro-template"
import { ModernDesignerTemplate } from "@/components/templates/modern-designer-template"

interface UserProfile {
  name: string
  email: string
  profile: {
    bio: string
    skills: string[]
    experience: Array<{
      title: string
      company: string
      duration: string
      description: string
    }>
    socialLinks: {
      linkedin?: string
      github?: string
      twitter?: string
      website?: string
    }
    avatar: string
  }
}

interface TemplateRendererProps {
  templateId: string
  profile: UserProfile
}

export function TemplateRenderer({ templateId, profile }: TemplateRendererProps) {
  // Ensure profile has default values to prevent template errors
  const safeProfile: UserProfile = {
    name: profile.name || "Your Name",
    email: profile.email || "your.email@example.com",
    profile: {
      bio: profile.profile?.bio || "Add your professional bio to showcase your expertise and personality.",
      skills: profile.profile?.skills?.length > 0 ? profile.profile.skills : ["Add", "Your", "Skills"],
      experience:
        profile.profile?.experience?.length > 0
          ? profile.profile.experience
          : [
              {
                title: "Your Job Title",
                company: "Company Name",
                duration: "2020 - Present",
                description: "Add your work experience and achievements here.",
              },
            ],
      socialLinks: profile.profile?.socialLinks || {},
      avatar: profile.profile?.avatar || "",
    },
  }

  switch (templateId) {
    case "minimal-dev":
      return <MinimalDevTemplate profile={safeProfile} />
    case "creative-artist":
      return <CreativeArtistTemplate profile={safeProfile} />
    case "business-pro":
      return <BusinessProTemplate profile={safeProfile} />
    case "modern-designer":
      return <ModernDesignerTemplate profile={safeProfile} />
    default:
      return <MinimalDevTemplate profile={safeProfile} />
  }
}
