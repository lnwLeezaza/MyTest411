"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { getCurrentUser } from "@/lib/auth"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, FileText, CheckCircle, Clock } from "lucide-react"
import { MyEvaluationStatus } from "@/components/dashboard/evaluatee/my-evaluation-status"
import { useRouter } from "next/navigation"

export default function EvaluateeDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    activeRounds: 0,
    uploadedDocuments: 0,
    completedEvaluations: 0,
    pendingEvaluations: 0,
  })
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    async function fetchData() {
      const currentUser = getCurrentUser()
      if (!currentUser) {
        router.push("/login")
        return
      }

      setUser(currentUser)
      const supabase = createBrowserClient()

      const [
        { count: activeRounds },
        { count: uploadedDocuments },
        { count: completedEvaluations },
        { count: pendingEvaluations },
      ] = await Promise.all([
        supabase.from("evaluation_rounds").select("*", { count: "exact", head: true }).eq("status", "active"),
        supabase.from("documents").select("*", { count: "exact", head: true }).eq("evaluatee_id", currentUser.id),
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .eq("evaluatee_id", currentUser.id)
          .eq("status", "completed"),
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .eq("evaluatee_id", currentUser.id)
          .in("status", ["pending", "in_progress"]),
      ])

      setStats({
        activeRounds: activeRounds || 0,
        uploadedDocuments: uploadedDocuments || 0,
        completedEvaluations: completedEvaluations || 0,
        pendingEvaluations: pendingEvaluations || 0,
      })
      setLoading(false)
    }

    fetchData()
  }, [router])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) return null

  const statsData = [
    {
      title: "รอบการประเมินที่เปิดอยู่",
      value: stats.activeRounds,
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "เอกสารที่อัปโหลด",
      value: stats.uploadedDocuments,
      icon: FileText,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "การประเมินที่เสร็จสิ้น",
      value: stats.completedEvaluations,
      icon: CheckCircle,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "รอการประเมิน",
      value: stats.pendingEvaluations,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">ยินดีต้อนรับ, {user.full_name}</h2>
        <p className="text-slate-600 mt-1">ติดตามสถานะการประเมินผลการปฏิบัติงานของคุณ</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">{stat.title}</CardTitle>
              <div className={cn("p-2 rounded-lg", stat.bgColor)}>
                <stat.icon className={cn("h-5 w-5", stat.color)} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <MyEvaluationStatus userId={user.id} />
    </div>
  )
}
