"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TemplateRenderer } from "./template-renderer"
import { TEMPLATES } from "@/lib/templates"
import Link from "next/link"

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

export function TemplatePreview() {
  const searchParams = useSearchParams()
  const templateId = searchParams.get("template") || "minimal-dev"
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [previewMode, setPreviewMode] = useState<"desktop" | "tablet" | "mobile">("desktop")

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const response = await fetch("/api/profile")
      if (response.ok) {
        const data = await response.json()
        setProfile(data)
      }
    } catch (error) {
      console.error("Error fetching profile:", error)
    } finally {
      setLoading(false)
    }
  }

  const template = TEMPLATES[templateId as keyof typeof TEMPLATES]

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4">
            <div className="animate-pulse">
              <div className="h-8 bg-muted rounded w-48"></div>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!profile || !template) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground mb-4">
              {!profile ? "Unable to load profile data" : "Template not found"}
            </p>
            <Button asChild>
              <Link href="/templates">Back to Templates</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Preview Header */}
      <div className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button asChild variant="outline" size="sm" className="bg-transparent">
                <Link href="/templates">← Back to Templates</Link>
              </Button>
              <div>
                <h1 className="text-lg font-semibold text-foreground">{template.name}</h1>
                <p className="text-sm text-muted-foreground">{template.description}</p>
              </div>
              <Badge variant="secondary">{template.category}</Badge>
            </div>

            <div className="flex items-center space-x-4">
              {/* Responsive Preview Controls */}
              <div className="hidden md:flex items-center space-x-2 bg-muted rounded-lg p-1">
                <Button
                  variant={previewMode === "desktop" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setPreviewMode("desktop")}
                  className={previewMode !== "desktop" ? "bg-transparent" : ""}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M6 20h12" />
                  </svg>
                </Button>
                <Button
                  variant={previewMode === "tablet" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setPreviewMode("tablet")}
                  className={previewMode !== "tablet" ? "bg-transparent" : ""}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="5" y="2" width="14" height="20" rx="2" />
                    <path d="M12 18h.01" />
                  </svg>
                </Button>
                <Button
                  variant={previewMode === "mobile" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setPreviewMode("mobile")}
                  className={previewMode !== "mobile" ? "bg-transparent" : ""}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect x="7" y="2" width="10" height="20" rx="2" />
                    <path d="M12 18h.01" />
                  </svg>
                </Button>
              </div>

              <div className="flex space-x-2">
                <Button asChild variant="outline" className="bg-transparent">
                  <Link href={`/portfolio/customize?template=${templateId}`}>Customize</Link>
                </Button>
                <Button asChild>
                  <Link href={`/portfolio/export?template=${templateId}`}>Export</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Container */}
      <div className="bg-muted/30 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-center">
            <div
              className={`bg-background shadow-lg transition-all duration-300 ${
                previewMode === "desktop"
                  ? "w-full max-w-none"
                  : previewMode === "tablet"
                    ? "w-[768px] max-w-full"
                    : "w-[375px] max-w-full"
              }`}
              style={{
                minHeight: previewMode === "mobile" ? "667px" : "800px",
              }}
            >
              <TemplateRenderer templateId={templateId} profile={profile} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
