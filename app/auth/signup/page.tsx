import { SignUpForm } from "@/components/auth/signup-form"

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground">Portfolio Builder</h1>
          <p className="text-muted-foreground mt-2">Create stunning portfolios with ease</p>
        </div>
        <SignUpForm />
      </div>
    </div>
  )
}
