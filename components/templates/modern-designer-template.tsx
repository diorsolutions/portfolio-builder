"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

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

interface ModernDesignerTemplateProps {
  profile: UserProfile
}

export function ModernDesignerTemplate({ profile }: ModernDesignerTemplateProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-sm border-b border-border z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10">
                <AvatarImage src={profile.profile.avatar || "/placeholder.svg"} alt={profile.name} />
                <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-semibold text-foreground">{profile.name}</span>
            </div>
            <div className="hidden md:flex space-x-6">
              <a href="#work" className="text-muted-foreground hover:text-foreground transition-colors">
                Work
              </a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold text-foreground mb-6 font-[var(--font-playfair)]">
              Design That Tells Stories
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">{profile.profile.bio}</p>
            <div className="flex flex-wrap gap-3 justify-center mb-8">
              {profile.profile.skills.slice(0, 6).map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
            <Button size="lg" className="text-lg px-8">
              View My Work
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section id="work" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12 font-[var(--font-playfair)]">
            Featured Projects
          </h2>
          <div className="space-y-20">
            {[1, 2, 3].map((i) => (
              <div key={i} className="grid lg:grid-cols-2 gap-12 items-center">
                <div className={`${i % 2 === 0 ? "lg:order-2" : ""}`}>
                  <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden">
                    <img
                      src={`/modern-design-project.png?height=400&width=600&query=modern design project ${i}`}
                      alt={`Project ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className={`${i % 2 === 0 ? "lg:order-1" : ""}`}>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Project {i}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    A comprehensive design solution that combines user experience research, visual design, and strategic
                    thinking to create meaningful digital experiences.
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge variant="outline">UI/UX Design</Badge>
                    <Badge variant="outline">Branding</Badge>
                    <Badge variant="outline">Prototyping</Badge>
                  </div>
                  <Button variant="outline" className="bg-transparent">
                    View Case Study
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6 font-[var(--font-playfair)]">About Me</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{profile.profile.bio}</p>
                <div className="space-y-4">
                  {profile.profile.experience.slice(0, 2).map((exp, index) => (
                    <div key={index}>
                      <h4 className="font-semibold text-foreground">{exp.title}</h4>
                      <p className="text-muted-foreground text-sm">
                        {exp.company} • {exp.duration}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-foreground mb-4">Design Tools</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {["Figma", "Adobe CC", "Sketch", "Principle", "Framer", "InVision"].map((tool, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-sm">{tool}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-8 font-[var(--font-playfair)]">Let's Work Together</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear about it and discuss how we can bring your vision to life.
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            {Object.entries(profile.profile.socialLinks).map(([platform, url]) =>
              url ? (
                <Button key={platform} variant="outline" asChild className="bg-transparent">
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {platform.charAt(0).toUpperCase() + platform.slice(1)}
                  </a>
                </Button>
              ) : null,
            )}
          </div>
          <Button size="lg" className="text-lg px-8">
            <a href={`mailto:${profile.email}`}>Start a Project</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
