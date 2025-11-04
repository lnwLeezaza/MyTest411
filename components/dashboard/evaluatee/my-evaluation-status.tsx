import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface MyEvaluationStatusProps {
  userId: string
}

export async function MyEvaluationStatus({ userId }: MyEvaluationStatusProps) {
  const supabase = await getSupabaseServerClient()

  const { data: assignments } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluator:evaluator_id(full_name, position),
      round:round_id(title, evaluation_deadline)
    `,
    )
    .eq("evaluatee_id", userId)
    .order("assigned_at", { ascending: false })

  const statusLabels = {
    pending: { label: "รอดำเนินการ", variant: "secondary" as const },
    in_progress: { label: "กำลังดำเนินการ", variant: "default" as const },
    completed: { label: "เสร็จสิ้น", variant: "success" as const },
  }

  const totalAssignments = assignments?.length || 0
  const completedAssignments = assignments?.filter((a) => a.status === "completed").length || 0
  const progressPercentage = totalAssignments > 0 ? (completedAssignments / totalAssignments) * 100 : 0

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>ความคืบหน้าการประเมิน</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-600">
                เสร็จสิ้น {completedAssignments} จาก {totalAssignments} การประเมิน
              </span>
              <span className="font-medium">{progressPercentage.toFixed(0)}%</span>
            </div>
            <Progress value={progressPercentage} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>สถานะการประเมินของฉัน</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {assignments && assignments.length > 0 ? (
              assignments.map((assignment: any) => (
                <div
                  key={assignment.id}
                  className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="font-medium">{assignment.round?.title}</div>
                    <div className="text-sm text-slate-600">
                      ประเมินโดย: {assignment.evaluator?.full_name}
                      {assignment.evaluator?.position && ` (${assignment.evaluator.position})`}
                    </div>
                    <div className="text-xs text-slate-500">
                      กำหนดส่ง:{" "}
                      {new Date(assignment.round?.evaluation_deadline).toLocaleDateString("th-TH", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                  </div>
                  <Badge variant={statusLabels[assignment.status as keyof typeof statusLabels].variant}>
                    {statusLabels[assignment.status as keyof typeof statusLabels].label}
                  </Badge>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500">ยังไม่มีการมอบหมายการประเมิน</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
