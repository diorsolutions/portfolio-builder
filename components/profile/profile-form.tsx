"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ImageUpload } from "@/components/ui/image-upload"
import { useToast } from "@/hooks/use-toast"

interface Experience {
  title: string
  company: string
  duration: string
  description: string
}

interface ProfileData {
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

export function ProfileForm() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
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
          title: "Profile updated",
          description: "Your profile has been successfully updated.",
        })
      } else {
        throw new Error("Failed to update profile")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update profile. Please try again.",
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

  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-muted rounded w-1/4"></div>
                <div className="h-10 bg-muted rounded"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (!profile) {
    return <div>Error loading profile</div>
  }

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>Your name and contact details</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-base font-medium mb-4 block">Profile Picture</Label>
            <ImageUpload
              variant="avatar"
              value={profile.profile.avatar}
              onChange={(url) =>
                setProfile({
                  ...profile,
                  profile: { ...profile.profile, avatar: url },
                })
              }
            />
          </div>
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" value={profile.email} disabled className="bg-muted" />
          </div>
        </CardContent>
      </Card>

      {/* Bio */}
      <Card>
        <CardHeader>
          <CardTitle>Bio</CardTitle>
          <CardDescription>Tell visitors about yourself</CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            value={profile.profile.bio}
            onChange={(e) =>
              setProfile({
                ...profile,
                profile: { ...profile.profile, bio: e.target.value },
              })
            }
            placeholder="Write a compelling bio that showcases your personality and expertise..."
            rows={4}
          />
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Skills</CardTitle>
          <CardDescription>Add your technical and professional skills</CardDescription>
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
              <Badge key={index} variant="secondary" className="cursor-pointer" onClick={() => removeSkill(index)}>
                {skill} ×
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Experience */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Experience</CardTitle>
              <CardDescription>Your work history and achievements</CardDescription>
            </div>
            <Button onClick={addExperience} variant="outline" size="sm">
              Add Experience
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {profile.profile.experience.map((exp, index) => (
            <div key={index} className="border rounded-lg p-4 space-y-4">
              <div className="flex justify-between items-start">
                <h4 className="font-medium">Experience {index + 1}</h4>
                <Button
                  onClick={() => removeExperience(index)}
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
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
            <Label htmlFor="website">Personal Website</Label>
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

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving} size="lg">
          {saving ? "Saving..." : "Save Profile"}
        </Button>
      </div>
    </div>
  )
}
