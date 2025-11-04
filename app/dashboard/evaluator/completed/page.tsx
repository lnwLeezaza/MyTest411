import { getCurrentUser } from "@/lib/auth"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye } from "lucide-react"
import Link from "next/link"

export default async function CompletedPage() {
  const user = await getCurrentUser()
  const supabase = await getSupabaseServerClient()

  if (!user) return null

  const { data: completedAssignments } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluatee:evaluatee_id(full_name, employee_id, department, position),
      round:round_id(title)
    `,
    )
    .eq("evaluator_id", user.id)
    .eq("status", "completed")
    .order("completed_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">การประเมินที่เสร็จสิ้น</h2>
        <p className="text-slate-600 mt-1">รายการประเมินที่คุณส่งเรียบร้อยแล้ว</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>รายการที่เสร็จสิ้น</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {completedAssignments && completedAssignments.length > 0 ? (
              completedAssignments.map((assignment: any) => (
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
                      ส่งเมื่อ:{" "}
                      {new Date(assignment.completed_at).toLocaleDateString("th-TH", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="success">เสร็จสิ้น</Badge>
                    <Button size="sm" variant="outline" asChild>
                      <Link href={`/dashboard/evaluator/evaluate/${assignment.id}`}>
                        <Eye className="h-4 w-4 mr-2" />
                        ดู
                      </Link>
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-slate-500">ยังไม่มีการประเมินที่เสร็จสิ้น</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
