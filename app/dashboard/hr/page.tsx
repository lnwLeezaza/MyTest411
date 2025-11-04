"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, CheckCircle, Clock } from "lucide-react"
import { RecentEvaluationsClient } from "@/components/dashboard/hr/recent-evaluations-client"

export default function HRDashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeRounds: 0,
    completedEvaluations: 0,
    pendingEvaluations: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStats() {
      const supabase = createBrowserClient()

      const [
        { count: totalUsers },
        { count: activeRounds },
        { count: completedEvaluations },
        { count: pendingEvaluations },
      ] = await Promise.all([
        supabase.from("users").select("*", { count: "exact", head: true }),
        supabase.from("evaluation_rounds").select("*", { count: "exact", head: true }).eq("status", "active"),
        supabase.from("evaluator_assignments").select("*", { count: "exact", head: true }).eq("status", "completed"),
        supabase
          .from("evaluator_assignments")
          .select("*", { count: "exact", head: true })
          .in("status", ["pending", "in_progress"]),
      ])

      setStats({
        totalUsers: totalUsers || 0,
        activeRounds: activeRounds || 0,
        completedEvaluations: completedEvaluations || 0,
        pendingEvaluations: pendingEvaluations || 0,
      })
      setLoading(false)
    }

    fetchStats()
  }, [])

  const statsData = [
    {
      title: "ผู้ใช้ทั้งหมด",
      value: stats.totalUsers,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "รอบการประเมินที่เปิดอยู่",
      value: stats.activeRounds,
      icon: Calendar,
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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">ภาพรวม</h2>
        <p className="text-slate-600 mt-1">สรุปข้อมูลการประเมินผลการปฏิบัติงาน</p>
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

      <RecentEvaluationsClient />
    </div>
  )
}
