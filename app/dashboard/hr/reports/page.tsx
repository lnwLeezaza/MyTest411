import { getSupabaseServerClient } from "@/lib/supabase/server"
import { EvaluationReports } from "@/components/dashboard/hr/evaluation-reports"

export default async function ReportsPage() {
  const supabase = await getSupabaseServerClient()

  // Get all completed evaluations with scores
  const { data: completedEvaluations } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluatee:evaluatee_id(full_name, employee_id, department, position),
      evaluator:evaluator_id(full_name),
      round:round_id(title),
      scores:evaluation_scores(
        *,
        criteria:criteria_id(criteria_name, max_score, category, weight)
      )
    `,
    )
    .eq("status", "completed")
    .order("completed_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">รายงานผลการประเมิน</h2>
        <p className="text-slate-600 mt-1">สรุปและวิเคราะห์ผลการประเมินผลการปฏิบัติงาน</p>
      </div>

      <EvaluationReports evaluations={completedEvaluations || []} />
    </div>
  )
}
