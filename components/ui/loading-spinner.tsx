"use client"

import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  className?: string
  size?: "sm" | "md" | "lg"
}

export function LoadingSpinner({ className, size = "md" }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-6 w-6",
    lg: "h-8 w-8",
  }

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-2 border-muted border-t-foreground",
        sizeClasses[size],
        className,
      )}
    />
  )
}

export function LoadingMessage({ message = "Please wait..." }: { message?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 p-8">
      <LoadingSpinner />
      <span className="text-muted-foreground">{message}</span>
    </div>
  )
}
