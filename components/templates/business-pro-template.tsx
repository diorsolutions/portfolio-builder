"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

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

interface BusinessProTemplateProps {
  profile: UserProfile
}

export function BusinessProTemplate({ profile }: BusinessProTemplateProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-12 w-12">
                <AvatarImage src={profile.profile.avatar || "/placeholder.svg"} alt={profile.name} />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-xl font-bold text-foreground">{profile.name}</h1>
                <p className="text-muted-foreground text-sm">Professional Consultant</p>
              </div>
            </div>
            <div className="flex gap-2">
              {Object.entries(profile.profile.socialLinks).map(([platform, url]) =>
                url ? (
                  <Button key={platform} variant="outline" size="sm" asChild className="bg-transparent">
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {platform.charAt(0).toUpperCase() + platform.slice(1)}
                    </a>
                  </Button>
                ) : null,
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6 font-[var(--font-playfair)]">Executive Summary</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">{profile.profile.bio}</p>
            <Button size="lg" className="text-lg px-8">
              <a href={`mailto:${profile.email}`}>Schedule Consultation</a>
            </Button>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Professional Experience */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-6">Professional Experience</h2>
              <div className="space-y-6">
                {profile.profile.experience.map((exp, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{exp.title}</CardTitle>
                          <CardDescription className="text-base">{exp.company}</CardDescription>
                        </div>
                        <Badge variant="outline">{exp.duration}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{exp.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Services */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-6">Services Offered</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {["Strategic Consulting", "Business Development", "Process Optimization", "Market Analysis"].map(
                  (service, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <CardTitle className="text-lg">{service}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-muted-foreground">
                          Professional {service.toLowerCase()} services tailored to your business needs.
                        </p>
                      </CardContent>
                    </Card>
                  ),
                )}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Core Competencies */}
            <Card>
              <CardHeader>
                <CardTitle>Core Competencies</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {profile.profile.skills.map((skill, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{skill}</span>
                      <Badge variant="secondary">Expert</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-muted-foreground text-sm">{profile.email}</p>
                </div>
                <Button className="w-full">
                  <a href={`mailto:${profile.email}`}>Send Message</a>
                </Button>
              </CardContent>
            </Card>

            {/* Testimonials Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle>Client Testimonials</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <blockquote className="text-sm italic text-muted-foreground">
                    "Exceptional strategic guidance that transformed our business approach."
                  </blockquote>
                  <div className="text-xs text-muted-foreground">— Client Name, Company</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
