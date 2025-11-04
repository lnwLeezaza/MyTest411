import { notFound, redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { EvaluationForm } from "@/components/dashboard/evaluator/evaluation-form"
import { User, Briefcase, Building2, Calendar } from "lucide-react"

interface EvaluatePageProps {
  params: Promise<{ id: string }>
}

export default async function EvaluatePage({ params }: EvaluatePageProps) {
  const { id } = await params
  const user = await getCurrentUser()
  const supabase = await getSupabaseServerClient()

  if (!user) {
    redirect("/login")
  }

  // Get assignment details
  const { data: assignment } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluatee:evaluatee_id(full_name, employee_id, department, position, email, phone),
      round:round_id(title, description, evaluation_deadline),
      existing_scores:evaluation_scores(
        *,
        criteria:criteria_id(*)
      )
    `,
    )
    .eq("id", id)
    .eq("evaluator_id", user.id)
    .single()

  if (!assignment) {
    notFound()
  }

  // Get evaluation criteria for this round
  const { data: criteria } = await supabase
    .from("evaluation_criteria")
    .select("*")
    .eq("round_id", assignment.round_id)
    .order("display_order", { ascending: true })

  // Get documents uploaded by evaluatee
  const { data: documents } = await supabase
    .from("documents")
    .select("*")
    .eq("evaluatee_id", assignment.evaluatee_id)
    .eq("round_id", assignment.round_id)
    .order("uploaded_at", { ascending: false })

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">ประเมินผลการปฏิบัติงาน</h2>
        <p className="text-slate-600 mt-1">{assignment.round?.title}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>ข้อมูลผู้รับการประเมิน</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <User className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">ชื่อ-นามสกุล</div>
                    <div className="font-medium">{assignment.evaluatee?.full_name}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Briefcase className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">ตำแหน่ง</div>
                    <div className="font-medium">{assignment.evaluatee?.position}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Building2 className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">แผนก</div>
                    <div className="font-medium">{assignment.evaluatee?.department}</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <Calendar className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-600">รหัสพนักงาน</div>
                    <div className="font-medium">{assignment.evaluatee?.employee_id}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>แบบฟอร์มประเมิน</CardTitle>
            </CardHeader>
            <CardContent>
              <EvaluationForm
                assignmentId={assignment.id}
                criteria={criteria || []}
                existingScores={assignment.existing_scores || []}
                assignmentStatus={assignment.status}
              />
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>รายละเอียดรอบการประเมิน</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="text-sm text-slate-600">กำหนดส่ง</div>
                <div className="font-medium">
                  {new Date(assignment.round?.evaluation_deadline).toLocaleDateString("th-TH", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>
              <div>
                <div className="text-sm text-slate-600">สถานะ</div>
                <Badge variant={assignment.status === "completed" ? "success" : "default"}>
                  {assignment.status === "completed"
                    ? "เสร็จสิ้น"
                    : assignment.status === "in_progress"
                      ? "กำลังดำเนินการ"
                      : "รอดำเนินการ"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>เอกสารประกอบ</CardTitle>
            </CardHeader>
            <CardContent>
              {documents && documents.length > 0 ? (
                <div className="space-y-2">
                  {documents.map((doc: any) => (
                    <div
                      key={doc.id}
                      className="p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div className="font-medium text-sm">{doc.file_name}</div>
                      <div className="text-xs text-slate-600">{doc.document_type}</div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-sm text-slate-500 text-center py-4">ไม่มีเอกสารประกอบ</div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
