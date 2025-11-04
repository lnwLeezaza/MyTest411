import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import Link from "next/link"

interface PendingAssignmentsProps {
  evaluatorId: string
}

export async function PendingAssignments({ evaluatorId }: PendingAssignmentsProps) {
  const supabase = await getSupabaseServerClient()

  const { data: assignments } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluatee:evaluatee_id(full_name, employee_id, department, position),
      round:round_id(title, evaluation_deadline)
    `,
    )
    .eq("evaluator_id", evaluatorId)
    .in("status", ["pending", "in_progress"])
    .order("assigned_at", { ascending: false })

  const statusLabels = {
    pending: { label: "รอดำเนินการ", variant: "secondary" as const },
    in_progress: { label: "กำลังดำเนินการ", variant: "default" as const },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>รายการที่ต้องประเมิน</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {assignments && assignments.length > 0 ? (
            assignments.map((assignment: any) => (
              <div
                key={assignment.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                <div className="space-y-1 flex-1">
                  <div className="font-medium">
                    {assignment.evaluatee?.full_name} ({assignment.evaluatee?.employee_id})
                  </div>
                  <div className="text-sm text-slate-600">
                    {assignment.evaluatee?.position} • {assignment.evaluatee?.department}
                  </div>
                  <div className="text-xs text-slate-500">{assignment.round?.title}</div>
                  <div className="text-xs text-slate-500">
                    กำหนดส่ง:{" "}
                    {new Date(assignment.round?.evaluation_deadline).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge variant={statusLabels[assignment.status as keyof typeof statusLabels].variant}>
                    {statusLabels[assignment.status as keyof typeof statusLabels].label}
                  </Badge>
                  <Button size="sm" asChild>
                    <Link href={`/dashboard/evaluator/evaluate/${assignment.id}`}>
                      <Eye className="h-4 w-4 mr-2" />
                      ประเมิน
                    </Link>
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-slate-500">ไม่มีรายการที่ต้องประเมิน</div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
