"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { TEMPLATES } from "@/lib/templates"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

interface ExportOptions {
  format: "nextjs" | "static-html" | "react-vite"
  includeAssets: boolean
  includeDependencies: boolean
  includeReadme: boolean
  deploymentGuide: boolean
}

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

export function PortfolioExporter() {
  const searchParams = useSearchParams()
  const templateId = searchParams.get("template") || "minimal-dev"
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [exporting, setExporting] = useState(false)
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    format: "nextjs",
    includeAssets: true,
    includeDependencies: true,
    includeReadme: true,
    deploymentGuide: true,
  })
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

  const handleExport = async () => {
    if (!profile) return

    setExporting(true)
    try {
      const response = await fetch("/api/portfolio/export", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          templateId,
          profile,
          options: exportOptions,
        }),
      })

      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `${profile.name.replace(/\s+/g, "-").toLowerCase()}-portfolio.zip`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)

        toast({
          title: "Export successful",
          description: "Your portfolio has been downloaded as a zip file.",
        })
      } else {
        throw new Error("Export failed")
      }
    } catch (error) {
      toast({
        title: "Export failed",
        description: "Unable to export portfolio. Please try again.",
        variant: "destructive",
      })
    } finally {
      setExporting(false)
    }
  }

  const template = TEMPLATES[templateId as keyof typeof TEMPLATES]

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-48"></div>
            <div className="h-4 bg-muted rounded w-3/4"></div>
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
                <h1 className="text-lg font-semibold text-foreground">Export {template.name}</h1>
                <p className="text-sm text-muted-foreground">Download your portfolio as a complete project</p>
              </div>
              <Badge variant="secondary">{template.category}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Export Options */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Export Format</CardTitle>
                  <CardDescription>Choose the project format for your portfolio</CardDescription>
                </CardHeader>
                <CardContent>
                  <RadioGroup
                    value={exportOptions.format}
                    onValueChange={(value) =>
                      setExportOptions({ ...exportOptions, format: value as ExportOptions["format"] })
                    }
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="nextjs" id="nextjs" />
                      <Label htmlFor="nextjs" className="flex-1">
                        <div>
                          <div className="font-medium">Next.js Project</div>
                          <div className="text-sm text-muted-foreground">
                            Full Next.js application with SSR, optimized images, and modern features
                          </div>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="static-html" id="static-html" />
                      <Label htmlFor="static-html" className="flex-1">
                        <div>
                          <div className="font-medium">Static HTML</div>
                          <div className="text-sm text-muted-foreground">
                            Pure HTML/CSS/JS files, ready to host anywhere
                          </div>
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="react-vite" id="react-vite" />
                      <Label htmlFor="react-vite" className="flex-1">
                        <div>
                          <div className="font-medium">React + Vite</div>
                          <div className="text-sm text-muted-foreground">
                            Modern React application with Vite for fast development
                          </div>
                        </div>
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Export Options</CardTitle>
                  <CardDescription>Customize what to include in your export</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeAssets"
                      checked={exportOptions.includeAssets}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, includeAssets: checked as boolean })
                      }
                    />
                    <Label htmlFor="includeAssets" className="flex-1">
                      <div>
                        <div className="font-medium">Include Assets</div>
                        <div className="text-sm text-muted-foreground">Images, icons, and other media files</div>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeDependencies"
                      checked={exportOptions.includeDependencies}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, includeDependencies: checked as boolean })
                      }
                    />
                    <Label htmlFor="includeDependencies" className="flex-1">
                      <div>
                        <div className="font-medium">Include Dependencies</div>
                        <div className="text-sm text-muted-foreground">Package.json with all required dependencies</div>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeReadme"
                      checked={exportOptions.includeReadme}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, includeReadme: checked as boolean })
                      }
                    />
                    <Label htmlFor="includeReadme" className="flex-1">
                      <div>
                        <div className="font-medium">Include README</div>
                        <div className="text-sm text-muted-foreground">Setup and customization instructions</div>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="deploymentGuide"
                      checked={exportOptions.deploymentGuide}
                      onCheckedChange={(checked) =>
                        setExportOptions({ ...exportOptions, deploymentGuide: checked as boolean })
                      }
                    />
                    <Label htmlFor="deploymentGuide" className="flex-1">
                      <div>
                        <div className="font-medium">Deployment Guide</div>
                        <div className="text-sm text-muted-foreground">
                          Instructions for Vercel, Netlify, and GitHub Pages
                        </div>
                      </div>
                    </Label>
                  </div>
                </CardContent>
              </Card>

              <Button onClick={handleExport} disabled={exporting} size="lg" className="w-full">
                {exporting ? "Exporting..." : "Download Portfolio"}
              </Button>
            </div>

            {/* Preview & Info */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>What You'll Get</CardTitle>
                  <CardDescription>Your exported portfolio will include</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Complete {exportOptions.format} project structure</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Your personalized {template.name} template</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">Responsive design for all devices</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <span className="text-sm">SEO optimized meta tags</span>
                  </div>
                  {exportOptions.includeDependencies && (
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">All required dependencies</span>
                    </div>
                  )}
                  {exportOptions.includeReadme && (
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Setup and customization guide</span>
                    </div>
                  )}
                  {exportOptions.deploymentGuide && (
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Deployment instructions</span>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Preview</CardTitle>
                  <CardDescription>This is what you're exporting</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                    <img
                      src={`/abstract-geometric-shapes.png?height=200&width=300&query=${template.name} portfolio preview`}
                      alt="Portfolio preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="mt-4 space-y-2">
                    <h4 className="font-medium">{profile.name}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2">{profile.profile.bio}</p>
                    <div className="flex flex-wrap gap-1">
                      {profile.profile.skills.slice(0, 3).map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {profile.profile.skills.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{profile.profile.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Deployment Options</CardTitle>
                  <CardDescription>Where you can host your portfolio</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Vercel</span>
                    <Badge variant="outline">Recommended</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Netlify</span>
                    <Badge variant="outline">Easy</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">GitHub Pages</span>
                    <Badge variant="outline">Free</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Any hosting provider</span>
                    <Badge variant="outline">Flexible</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
