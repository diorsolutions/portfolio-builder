"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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

export function ProfileOverview() {
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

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

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-muted rounded w-3/4"></div>
            <div className="h-4 bg-muted rounded w-1/2"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (!profile) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground">Unable to load profile</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Profile Overview</CardTitle>
            <CardDescription>Your portfolio information at a glance</CardDescription>
          </div>
          <Button asChild variant="outline">
            <Link href="/profile">Edit Profile</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={profile.profile.avatar || "/placeholder.svg"} alt={profile.name} />
            <AvatarFallback className="text-lg">{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h3 className="text-xl font-semibold">{profile.name}</h3>
            <p className="text-muted-foreground">{profile.email}</p>
          </div>
        </div>

        {profile.profile.bio && (
          <div>
            <h4 className="font-medium mb-2">Bio</h4>
            <p className="text-muted-foreground">{profile.profile.bio}</p>
          </div>
        )}

        {profile.profile.skills.length > 0 && (
          <div>
            <h4 className="font-medium mb-2">Skills</h4>
            <div className="flex flex-wrap gap-2">
              {profile.profile.skills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        )}

        {profile.profile.experience.length > 0 && (
          <div>
            <h4 className="font-medium mb-2">Latest Experience</h4>
            <div className="space-y-2">
              {profile.profile.experience.slice(0, 2).map((exp, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <h5 className="font-medium">{exp.title}</h5>
                  <p className="text-sm text-muted-foreground">
                    {exp.company} • {exp.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
