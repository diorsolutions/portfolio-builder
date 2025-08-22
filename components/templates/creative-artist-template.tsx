"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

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

interface CreativeArtistTemplateProps {
  profile: UserProfile
}

export function CreativeArtistTemplate({ profile }: CreativeArtistTemplateProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <Avatar className="h-32 w-32 mx-auto mb-8">
            <AvatarImage src={profile.profile.avatar || "/placeholder.svg"} alt={profile.name} />
            <AvatarFallback className="text-4xl">{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h1 className="text-5xl font-bold text-foreground mb-4 font-[var(--font-playfair)]">{profile.name}</h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">{profile.profile.bio}</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {Object.entries(profile.profile.socialLinks).map(([platform, url]) =>
              url ? (
                <Button key={platform} variant="outline" size="lg" asChild className="bg-transparent">
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </a>
                </Button>
              ) : null,
            )}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12 font-[var(--font-playfair)]">
            Featured Work
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                  <img
                    src={`/abstract-colorful-artwork.png?height=400&width=400&query=creative artwork ${i}`}
                    alt={`Artwork ${i}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="mt-4">
                  <h3 className="font-semibold text-foreground">Project {i}</h3>
                  <p className="text-muted-foreground text-sm">Creative Description</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12 font-[var(--font-playfair)]">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-muted-foreground leading-relaxed mb-6">{profile.profile.bio}</p>
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Skills & Expertise</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile.profile.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="text-sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                {profile.profile.experience.slice(0, 3).map((exp, index) => (
                  <div key={index} className="border-l-4 border-primary pl-4">
                    <h4 className="font-semibold text-foreground">{exp.title}</h4>
                    <p className="text-muted-foreground text-sm">
                      {exp.company} • {exp.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8 font-[var(--font-playfair)]">Let's Create Together</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Ready to bring your vision to life? I'd love to hear about your project.
          </p>
          <Button size="lg" className="text-lg px-8">
            <a href={`mailto:${profile.email}`}>Get In Touch</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
