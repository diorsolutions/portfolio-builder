"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { TemplateRenderer } from "./template-renderer"
import { TEMPLATES } from "@/lib/templates"
import { useToast } from "@/hooks/use-toast"
import { LoadingMessage, LoadingSpinner } from "@/components/ui/loading-spinner"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import Link from "next/link"

interface Experience {
  title: string
  company: string
  duration: string
  description: string
}

interface UserProfile {
  name: string
  email: string
  profile: {
    bio: string
    skills: string[]
    experience: Experience[]
    socialLinks: {
      linkedin?: string
      github?: string
      twitter?: string
      website?: string
    }
    avatar: string
  }
}

export function PortfolioCustomizer() {
  const searchParams = useSearchParams()
  const templateId = searchParams.get("template") || "minimal-dev"
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [newSkill, setNewSkill] = useState("")
  const { toast } = useToast()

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

  const handleSave = async () => {
    if (!profile) return

    setSaving(true)
    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      })

      if (response.ok) {
        toast({
          title: "Portfolio updated",
          description: "Your portfolio has been successfully updated.",
        })
      } else {
        throw new Error("Failed to update portfolio")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update portfolio. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSaving(false)
    }
  }

  const addSkill = () => {
    if (newSkill.trim() && profile) {
      setProfile({
        ...profile,
        profile: {
          ...profile.profile,
          skills: [...profile.profile.skills, newSkill.trim()],
        },
      })
      setNewSkill("")
    }
  }

  const removeSkill = (index: number) => {
    if (profile) {
      setProfile({
        ...profile,
        profile: {
          ...profile.profile,
          skills: profile.profile.skills.filter((_, i) => i !== index),
        },
      })
    }
  }

  const addExperience = () => {
    if (profile) {
      setProfile({
        ...profile,
        profile: {
          ...profile.profile,
          experience: [...profile.profile.experience, { title: "", company: "", duration: "", description: "" }],
        },
      })
    }
  }

  const updateExperience = (index: number, field: keyof Experience, value: string) => {
    if (profile) {
      const updatedExperience = [...profile.profile.experience]
      updatedExperience[index] = { ...updatedExperience[index], [field]: value }
      setProfile({
        ...profile,
        profile: {
          ...profile.profile,
          experience: updatedExperience,
        },
      })
    }
  }

  const removeExperience = (index: number) => {
    if (profile) {
      setProfile({
        ...profile,
        profile: {
          ...profile.profile,
          experience: profile.profile.experience.filter((_, i) => i !== index),
        },
      })
    }
  }

  const template = TEMPLATES[templateId as keyof typeof TEMPLATES]

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <LoadingMessage message="Loading your portfolio data..." />
        </div>
      </div>
    )
  }

  if (!profile || !template) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground mb-4">Unable to load data</p>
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
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button asChild variant="outline" size="sm" className="bg-transparent">
                <Link href={`/portfolio/preview?template=${templateId}`}>← Back to Preview</Link>
              </Button>
              <div>
                <h1 className="text-lg font-semibold text-foreground">Customize {template.name}</h1>
                <p className="text-sm text-muted-foreground">Edit your information and see live changes</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <Button onClick={handleSave} disabled={saving}>
                {saving ? (
                  <>
                    <LoadingSpinner size="sm" className="mr-2" />
                    Saving...
                  </>
                ) : (
                  "Save Changes"
                )}
              </Button>
              <Button asChild variant="outline" className="bg-transparent">
                <Link href={`/portfolio/export?template=${templateId}`}>Export</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Editor Panel */}
          <div className="space-y-6">
            {/* Basic Information */}
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Update your name and bio</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={profile.profile.bio}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profile: { ...profile.profile, bio: e.target.value },
                      })
                    }
                    rows={4}
                    placeholder="Write a compelling bio..."
                  />
                </div>
                <div>
                  <Label htmlFor="avatar">Avatar URL</Label>
                  <Input
                    id="avatar"
                    value={profile.profile.avatar}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profile: { ...profile.profile, avatar: e.target.value },
                      })
                    }
                    placeholder="https://example.com/avatar.jpg"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
                <CardDescription>Add your key skills and expertise</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill"
                    onKeyPress={(e) => e.key === "Enter" && addSkill()}
                  />
                  <Button onClick={addSkill} type="button">
                    Add
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.profile.skills.map((skill, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer hover:bg-destructive hover:text-destructive-foreground transition-colors"
                      onClick={() => removeSkill(index)}
                    >
                      {skill} ×
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Work Experience</CardTitle>
                    <CardDescription>Your professional work history</CardDescription>
                  </div>
                  <Button onClick={addExperience} variant="outline" size="sm">
                    Add Experience
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {profile.profile.experience.map((exp, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-4 bg-muted/30">
                    <div className="flex justify-between items-start">
                      <h4 className="font-medium">Experience {index + 1}</h4>
                      <Button
                        onClick={() => removeExperience(index)}
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        Remove
                      </Button>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Job Title</Label>
                        <Input
                          value={exp.title}
                          onChange={(e) => updateExperience(index, "title", e.target.value)}
                          placeholder="Software Engineer"
                        />
                      </div>
                      <div>
                        <Label>Company</Label>
                        <Input
                          value={exp.company}
                          onChange={(e) => updateExperience(index, "company", e.target.value)}
                          placeholder="Tech Company Inc."
                        />
                      </div>
                    </div>
                    <div>
                      <Label>Duration</Label>
                      <Input
                        value={exp.duration}
                        onChange={(e) => updateExperience(index, "duration", e.target.value)}
                        placeholder="Jan 2020 - Present"
                      />
                    </div>
                    <div>
                      <Label>Description</Label>
                      <Textarea
                        value={exp.description}
                        onChange={(e) => updateExperience(index, "description", e.target.value)}
                        placeholder="Describe your role and achievements..."
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
                {profile.profile.experience.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>No work experience added yet.</p>
                    <p className="text-sm">Click "Add Experience" to get started.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Social Links */}
            <Card>
              <CardHeader>
                <CardTitle>Social Links</CardTitle>
                <CardDescription>Connect your social profiles</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="linkedin">LinkedIn</Label>
                  <Input
                    id="linkedin"
                    value={profile.profile.socialLinks.linkedin || ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profile: {
                          ...profile.profile,
                          socialLinks: { ...profile.profile.socialLinks, linkedin: e.target.value },
                        },
                      })
                    }
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
                <div>
                  <Label htmlFor="github">GitHub</Label>
                  <Input
                    id="github"
                    value={profile.profile.socialLinks.github || ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profile: {
                          ...profile.profile,
                          socialLinks: { ...profile.profile.socialLinks, github: e.target.value },
                        },
                      })
                    }
                    placeholder="https://github.com/yourusername"
                  />
                </div>
                <div>
                  <Label htmlFor="twitter">Twitter</Label>
                  <Input
                    id="twitter"
                    value={profile.profile.socialLinks.twitter || ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profile: {
                          ...profile.profile,
                          socialLinks: { ...profile.profile.socialLinks, twitter: e.target.value },
                        },
                      })
                    }
                    placeholder="https://twitter.com/yourusername"
                  />
                </div>
                <div>
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={profile.profile.socialLinks.website || ""}
                    onChange={(e) =>
                      setProfile({
                        ...profile,
                        profile: {
                          ...profile.profile,
                          socialLinks: { ...profile.profile.socialLinks, website: e.target.value },
                        },
                      })
                    }
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Preview Panel */}
          <div className="lg:sticky lg:top-24 lg:h-[calc(100vh-6rem)]">
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Live Preview</CardTitle>
                <CardDescription>See your changes in real-time</CardDescription>
              </CardHeader>
              <CardContent className="p-0 h-full">
                <div className="h-full overflow-auto bg-muted/30 rounded-b-lg">
                  <div className="scale-50 origin-top-left w-[200%] h-[200%]">
                    <TemplateRenderer templateId={templateId} profile={profile} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
