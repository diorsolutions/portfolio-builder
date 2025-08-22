"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageUpload } from "@/components/ui/image-upload"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface PortfolioItem {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  url?: string
}

interface PortfolioGalleryProps {
  items: PortfolioItem[]
  onChange: (items: PortfolioItem[]) => void
  editable?: boolean
}

export function PortfolioGallery({ items, onChange, editable = false }: PortfolioGalleryProps) {
  const [editingItem, setEditingItem] = useState<string | null>(null)

  const addItem = () => {
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      title: "",
      description: "",
      image: "",
      tags: [],
      url: "",
    }
    onChange([...items, newItem])
    setEditingItem(newItem.id)
  }

  const updateItem = (id: string, updates: Partial<PortfolioItem>) => {
    onChange(items.map((item) => (item.id === id ? { ...item, ...updates } : item)))
  }

  const removeItem = (id: string) => {
    onChange(items.filter((item) => item.id !== id))
  }

  const addTag = (itemId: string, tag: string) => {
    if (tag.trim()) {
      const item = items.find((i) => i.id === itemId)
      if (item && !item.tags.includes(tag.trim())) {
        updateItem(itemId, { tags: [...item.tags, tag.trim()] })
      }
    }
  }

  const removeTag = (itemId: string, tagIndex: number) => {
    const item = items.find((i) => i.id === itemId)
    if (item) {
      updateItem(itemId, { tags: item.tags.filter((_, i) => i !== tagIndex) })
    }
  }

  if (!editable) {
    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <div className="aspect-video bg-muted">
              {item.image ? (
                <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">No image</div>
              )}
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
              <div className="flex flex-wrap gap-1">
                {item.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Portfolio Items</h3>
        <Button onClick={addItem} variant="outline" size="sm">
          Add Item
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {items.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-base">Portfolio Item</CardTitle>
                <Button
                  onClick={() => removeItem(item.id)}
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                >
                  Remove
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Image</Label>
                <ImageUpload
                  value={item.image}
                  onChange={(url) => updateItem(item.id, { image: url })}
                  placeholder="Upload portfolio image"
                />
              </div>

              <div>
                <Label htmlFor={`title-${item.id}`}>Title</Label>
                <Input
                  id={`title-${item.id}`}
                  value={item.title}
                  onChange={(e) => updateItem(item.id, { title: e.target.value })}
                  placeholder="Project title"
                />
              </div>

              <div>
                <Label htmlFor={`description-${item.id}`}>Description</Label>
                <Textarea
                  id={`description-${item.id}`}
                  value={item.description}
                  onChange={(e) => updateItem(item.id, { description: e.target.value })}
                  placeholder="Describe your project..."
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor={`url-${item.id}`}>Project URL (optional)</Label>
                <Input
                  id={`url-${item.id}`}
                  value={item.url || ""}
                  onChange={(e) => updateItem(item.id, { url: e.target.value })}
                  placeholder="https://project-url.com"
                />
              </div>

              <div>
                <Label>Tags</Label>
                <div className="flex gap-2 mb-2">
                  <Input
                    placeholder="Add a tag"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addTag(item.id, e.currentTarget.value)
                        e.currentTarget.value = ""
                      }
                    }}
                  />
                </div>
                <div className="flex flex-wrap gap-1">
                  {item.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="cursor-pointer text-xs"
                      onClick={() => removeTag(item.id, index)}
                    >
                      {tag} ×
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
