"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { getCurrentUser } from "@/lib/auth"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ClipboardList, CheckCircle, Clock, Users } from "lucide-react"
import { PendingAssignments } from "@/components/dashboard/evaluator/pending-assignments"
import { useRouter } from "next/navigation"

export default function EvaluatorDashboardPage() {
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState({
    totalAssignments: 0,
    completedAssignments: 0,
    pendingAssignments: 0,
    inProgressAssignments: 0,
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
        { count: totalAssignments },
        { count: completedAssignments },
        { count: pendingAssignments },
        { count: inProgressAssignments },
      ] = await Promise.all([
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .eq("evaluator_id", currentUser.id),
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .eq("evaluator_id", currentUser.id)
          .eq("status", "completed"),
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .eq("evaluator_id", currentUser.id)
          .eq("status", "pending"),
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .eq("evaluator_id", currentUser.id)
          .eq("status", "in_progress"),
      ])

      setStats({
        totalAssignments: totalAssignments || 0,
        completedAssignments: completedAssignments || 0,
        pendingAssignments: pendingAssignments || 0,
        inProgressAssignments: inProgressAssignments || 0,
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
      title: "การมอบหมายทั้งหมด",
      value: stats.totalAssignments,
      icon: ClipboardList,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "เสร็จสิ้นแล้ว",
      value: stats.completedAssignments,
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      title: "กำลังดำเนินการ",
      value: stats.inProgressAssignments,
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "รอดำเนินการ",
      value: stats.pendingAssignments,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">ยินดีต้อนรับ, {user.full_name}</h2>
        <p className="text-slate-600 mt-1">จัดการการประเมินผลการปฏิบัติงานที่ได้รับมอบหมาย</p>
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

      <PendingAssignments evaluatorId={user.id} />
    </div>
  )
}
