"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"

export default function DashboardPage() {
  const router = useRouter()

  useEffect(() => {
    const user = getCurrentUser()

    if (!user) {
      router.push("/login")
      return
    }

    // Redirect based on role
    switch (user.role) {
      case "hr":
        router.push("/dashboard/hr")
        break
      case "evaluatee":
        router.push("/dashboard/evaluatee")
        break
      case "evaluator":
        router.push("/dashboard/evaluator")
        break
      default:
        router.push("/login")
    }
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">กำลังโหลด...</p>
      </div>
    </div>
  )
}
