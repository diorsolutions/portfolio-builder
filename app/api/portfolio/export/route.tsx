import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth/next"
import JSZip from "jszip"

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

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()

    if (!session?.user?.email) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { templateId, profile, options }: { templateId: string; profile: UserProfile; options: ExportOptions } =
      await request.json()

    const zip = new JSZip()

    // Generate files based on format
    switch (options.format) {
      case "nextjs":
        await generateNextJSProject(zip, templateId, profile, options)
        break
      case "static-html":
        await generateStaticHTMLProject(zip, templateId, profile, options)
        break
      case "react-vite":
        await generateReactViteProject(zip, templateId, profile, options)
        break
    }

    const zipBuffer = await zip.generateAsync({ type: "nodebuffer" })

    return new NextResponse(zipBuffer, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${profile.name.replace(/\s+/g, "-").toLowerCase()}-portfolio.zip"`,
      },
    })
  } catch (error) {
    console.error("Export error:", error)
    return NextResponse.json({ error: "Export failed" }, { status: 500 })
  }
}

async function generateNextJSProject(zip: JSZip, templateId: string, profile: UserProfile, options: ExportOptions) {
  // Package.json
  if (options.includeDependencies) {
    zip.file(
      "package.json",
      JSON.stringify(
        {
          name: `${profile.name.replace(/\s+/g, "-").toLowerCase()}-portfolio`,
          version: "1.0.0",
          private: true,
          scripts: {
            dev: "next dev",
            build: "next build",
            start: "next start",
            lint: "next lint",
          },
          dependencies: {
            next: "14.0.0",
            react: "^18",
            "react-dom": "^18",
            "@types/node": "^20",
            "@types/react": "^18",
            "@types/react-dom": "^18",
            typescript: "^5",
            tailwindcss: "^3.3.0",
            autoprefixer: "^10.4.16",
            postcss: "^8.4.31",
          },
        },
        null,
        2,
      ),
    )
  }

  // Next.js config
  zip.file(
    "next.config.js",
    `/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig`,
  )

  // Tailwind config
  zip.file(
    "tailwind.config.js",
    `/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`,
  )

  // PostCSS config
  zip.file(
    "postcss.config.js",
    `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`,
  )

  // TypeScript config
  zip.file(
    "tsconfig.json",
    JSON.stringify(
      {
        compilerOptions: {
          target: "es5",
          lib: ["dom", "dom.iterable", "es6"],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "preserve",
          incremental: true,
          plugins: [
            {
              name: "next",
            },
          ],
          paths: {
            "@/*": ["./*"],
          },
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"],
      },
      null,
      2,
    ),
  )

  // App structure
  zip.file("app/layout.tsx", generateLayoutFile(profile))
  zip.file("app/page.tsx", generatePageFile(templateId, profile))
  zip.file("app/globals.css", generateGlobalCSS())

  // Components
  const appFolder = zip.folder("components")
  if (appFolder) {
    appFolder.file(`${templateId}-template.tsx`, generateTemplateComponent(templateId, profile))
  }

  // README
  if (options.includeReadme) {
    zip.file("README.md", generateReadme(profile, options))
  }

  // Deployment guide
  if (options.deploymentGuide) {
    zip.file("DEPLOYMENT.md", generateDeploymentGuide())
  }
}

async function generateStaticHTMLProject(zip: JSZip, templateId: string, profile: UserProfile, options: ExportOptions) {
  // HTML file
  zip.file("index.html", generateStaticHTML(templateId, profile))

  // CSS file
  zip.file("styles.css", generateStaticCSS())

  // JavaScript file
  zip.file("script.js", generateStaticJS())

  if (options.includeReadme) {
    zip.file("README.md", generateStaticReadme(profile))
  }

  if (options.deploymentGuide) {
    zip.file("DEPLOYMENT.md", generateStaticDeploymentGuide())
  }
}

async function generateReactViteProject(zip: JSZip, templateId: string, profile: UserProfile, options: ExportOptions) {
  // Package.json for Vite
  if (options.includeDependencies) {
    zip.file(
      "package.json",
      JSON.stringify(
        {
          name: `${profile.name.replace(/\s+/g, "-").toLowerCase()}-portfolio`,
          private: true,
          version: "0.0.0",
          type: "module",
          scripts: {
            dev: "vite",
            build: "tsc && vite build",
            preview: "vite preview",
          },
          dependencies: {
            react: "^18.2.0",
            "react-dom": "^18.2.0",
          },
          devDependencies: {
            "@types/react": "^18.2.43",
            "@types/react-dom": "^18.2.17",
            "@vitejs/plugin-react": "^4.2.1",
            typescript: "^5.2.2",
            vite: "^5.0.8",
            tailwindcss: "^3.3.0",
            autoprefixer: "^10.4.16",
            postcss: "^8.4.31",
          },
        },
        null,
        2,
      ),
    )
  }

  // Vite config
  zip.file(
    "vite.config.ts",
    `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})`,
  )

  // Other config files...
  zip.file("index.html", generateViteHTML())
  zip.file("src/App.tsx", generateViteApp(templateId, profile))
  zip.file("src/main.tsx", generateViteMain())
  zip.file("src/index.css", generateGlobalCSS())

  if (options.includeReadme) {
    zip.file("README.md", generateViteReadme(profile))
  }
}

// Helper functions to generate file contents
function generateLayoutFile(profile: UserProfile): string {
  return `import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '${profile.name} - Portfolio',
  description: '${profile.profile.bio}',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}`
}

function generatePageFile(templateId: string, profile: UserProfile): string {
  return `import { ${templateId.charAt(0).toUpperCase() + templateId.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase())}Template } from '@/components/${templateId}-template'

const profile = ${JSON.stringify(profile, null, 2)}

export default function Home() {
  return <${templateId.charAt(0).toUpperCase() + templateId.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase())}Template profile={profile} />
}`
}

function generateGlobalCSS(): string {
  return `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #ffffff;
  --foreground: #1f2937;
  --card: #f8fafc;
  --card-foreground: #1f2937;
  --primary: #374151;
  --primary-foreground: #ffffff;
  --secondary: #6366f1;
  --secondary-foreground: #ffffff;
  --muted: #f8fafc;
  --muted-foreground: #1f2937;
  --accent: #6366f1;
  --accent-foreground: #ffffff;
  --border: #d1d5db;
}

body {
  background-color: var(--background);
  color: var(--foreground);
}`
}

function generateTemplateComponent(templateId: string, profile: UserProfile): string {
  // This would contain the actual template component code
  // For brevity, returning a simplified version
  return `export function ${templateId.charAt(0).toUpperCase() + templateId.slice(1).replace(/-([a-z])/g, (g) => g[1].toUpperCase())}Template({ profile }: { profile: any }) {
  return (
    <div className="min-h-screen bg-white">
      <header className="py-20 text-center">
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="text-xl text-gray-600 mt-4">{profile.profile.bio}</p>
      </header>
      {/* Template content would go here */}
    </div>
  )
}`
}

function generateReadme(profile: UserProfile, options: ExportOptions): string {
  return `# ${profile.name} - Portfolio

This is a ${options.format} portfolio website generated by Portfolio Builder.

## Getting Started

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

You can customize your portfolio by editing the files in the project.

## Deployment

See DEPLOYMENT.md for deployment instructions.
`
}

function generateDeploymentGuide(): string {
  return `# Deployment Guide

## Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

## Netlify

1. Build your project: \`npm run build\`
2. Upload the \`out\` folder to Netlify

## GitHub Pages

1. Enable GitHub Pages in your repository settings
2. Set up GitHub Actions for automatic deployment

## Other Hosting Providers

Upload the contents of the \`out\` folder after running \`npm run build\`.
`
}

function generateStaticHTML(templateId: string, profile: UserProfile): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${profile.name} - Portfolio</title>
    <meta name="description" content="${profile.profile.bio}">
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>
        <h1>${profile.name}</h1>
        <p>${profile.profile.bio}</p>
    </header>
    <main>
        <!-- Portfolio content -->
    </main>
    <script src="script.js"></script>
</body>
</html>`
}

function generateStaticCSS(): string {
  return `/* Portfolio Styles */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    line-height: 1.6;
    color: #333;
}

header {
    text-align: center;
    padding: 4rem 2rem;
    background: #f8fafc;
}

h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

/* Add more styles as needed */`
}

function generateStaticJS(): string {
  return `// Portfolio JavaScript
console.log('Portfolio loaded successfully!');

// Add interactive functionality here`
}

function generateStaticReadme(profile: UserProfile): string {
  return `# ${profile.name} - Portfolio

This is a static HTML portfolio website.

## Usage

1. Open index.html in your browser
2. Upload all files to your web hosting provider

## Customization

Edit the HTML, CSS, and JavaScript files to customize your portfolio.
`
}

function generateStaticDeploymentGuide(): string {
  return `# Static HTML Deployment

## GitHub Pages
1. Upload files to your repository
2. Enable GitHub Pages in settings

## Netlify
1. Drag and drop your folder to Netlify

## Any Web Host
Upload all files to your hosting provider's public folder.
`
}

function generateViteHTML(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Portfolio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>`
}

function generateViteApp(templateId: string, profile: UserProfile): string {
  return `import './index.css'

const profile = ${JSON.stringify(profile, null, 2)}

function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="py-20 text-center">
        <h1 className="text-4xl font-bold">{profile.name}</h1>
        <p className="text-xl text-gray-600 mt-4">{profile.profile.bio}</p>
      </header>
    </div>
  )
}

export default App`
}

function generateViteMain(): string {
  return `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`
}

function generateViteReadme(profile: UserProfile): string {
  return `# ${profile.name} - Portfolio

This is a React + Vite portfolio website.

## Getting Started

1. Install dependencies: \`npm install\`
2. Start development server: \`npm run dev\`
3. Build for production: \`npm run build\`

## Deployment

Upload the \`dist\` folder after building.
`
}
