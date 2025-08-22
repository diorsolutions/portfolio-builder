"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

interface Template {
  id: string
  name: string
  description: string
  category: string
  preview: string
  features: string[]
}

const templates: Template[] = [
  {
    id: "minimal-dev",
    name: "Minimal Developer",
    description: "Clean and focused design perfect for developers and engineers",
    category: "Developer",
    preview: "/minimal-developer-portfolio.png",
    features: ["Code-focused layout", "Project showcase", "Skills grid", "Contact form"],
  },
  {
    id: "creative-artist",
    name: "Creative Artist",
    description: "Bold and expressive template for artists and creative professionals",
    category: "Creative",
    preview: "/creative-artist-portfolio.png",
    features: ["Visual portfolio grid", "About section", "Services showcase", "Gallery layout"],
  },
  {
    id: "business-pro",
    name: "Business Professional",
    description: "Sophisticated template for consultants and business professionals",
    category: "Business",
    preview: "/business-professional-portfolio.png",
    features: ["Executive summary", "Experience timeline", "Testimonials", "Service offerings"],
  },
  {
    id: "modern-designer",
    name: "Modern Designer",
    description: "Contemporary design showcasing visual work and design process",
    category: "Design",
    preview: "/modern-designer-portfolio.png",
    features: ["Case studies", "Design process", "Tool proficiency", "Client work"],
  },
]

export function TemplateGallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const categories = ["All", "Developer", "Creative", "Business", "Design"]

  const filteredTemplates =
    selectedCategory === "All" ? templates : templates.filter((template) => template.category === selectedCategory)

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory !== category ? "bg-transparent" : ""}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-[4/3] bg-muted">
              <img
                src={template.preview || "/placeholder.svg"}
                alt={template.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold">{template.name}</h3>
                <Badge variant="secondary">{template.category}</Badge>
              </div>
              <p className="text-muted-foreground text-sm mb-4">{template.description}</p>

              <div className="space-y-3">
                <div>
                  <h4 className="text-sm font-medium mb-2">Features:</h4>
                  <div className="flex flex-wrap gap-1">
                    {template.features.map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button asChild size="sm" className="flex-1">
                    <Link href={`/portfolio/preview?template=${template.id}`}>Preview</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                    <Link href={`/portfolio/customize?template=${template.id}`}>Use Template</Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
