export const TEMPLATES = {
  "minimal-dev": {
    id: "minimal-dev",
    name: "Minimal Developer",
    description: "Clean and focused design perfect for developers and engineers",
    category: "Developer",
    component: "MinimalDevTemplate",
  },
  "creative-artist": {
    id: "creative-artist",
    name: "Creative Artist",
    description: "Bold and expressive template for artists and creative professionals",
    category: "Creative",
    component: "CreativeArtistTemplate",
  },
  "business-pro": {
    id: "business-pro",
    name: "Business Professional",
    description: "Sophisticated template for consultants and business professionals",
    category: "Business",
    component: "BusinessProTemplate",
  },
  "modern-designer": {
    id: "modern-designer",
    name: "Modern Designer",
    description: "Contemporary design showcasing visual work and design process",
    category: "Design",
    component: "ModernDesignerTemplate",
  },
} as const

export type TemplateId = keyof typeof TEMPLATES
