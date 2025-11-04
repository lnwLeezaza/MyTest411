"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatDistanceToNow } from "date-fns"
import { th } from "date-fns/locale"

export function RecentEvaluationsClient() {
  const [assignments, setAssignments] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAssignments() {
      const supabase = createBrowserClient()

      const { data } = await supabase
        .from("evaluator_assignments")
        .select(
          `
          *,
          evaluatee:evaluatee_id(full_name, employee_id),
          evaluator:evaluator_id(full_name),
          round:round_id(title)
        `,
        )
        .order("assigned_at", { ascending: false })
        .limit(10)

      setAssignments(data || [])
      setLoading(false)
    }

    fetchAssignments()
  }, [])

  const statusLabels = {
    pending: { label: "รอดำเนินการ", variant: "secondary" as const },
    in_progress: { label: "กำลังดำเนินการ", variant: "default" as const },
    completed: { label: "เสร็จสิ้น", variant: "success" as const },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>การมอบหมายล่าสุด</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="space-y-4">
            {assignments.length > 0 ? (
              assignments.map((assignment: any) => (
                <div
                  key={assignment.id}
                  className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="font-medium">
                      {assignment.evaluatee?.full_name} ({assignment.evaluatee?.employee_id})
                    </div>
                    <div className="text-sm text-slate-600">ประเมินโดย: {assignment.evaluator?.full_name}</div>
                    <div className="text-xs text-slate-500">{assignment.round?.title}</div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={statusLabels[assignment.status as keyof typeof statusLabels].variant}>
                      {statusLabels[assignment.status as keyof typeof statusLabels].label}
                    </Badge>
                    <span className="text-xs text-slate-500">
                      {formatDistanceToNow(new Date(assignment.assigned_at), {
                        addSuffix: true,
                        locale: th,
                      })}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500">ยังไม่มีการมอบหมายการประเมิน</div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
