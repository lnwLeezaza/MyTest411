import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CreateAssignmentForm } from "@/components/dashboard/hr/create-assignment-form"

export default async function NewAssignmentPage() {
  const supabase = await getSupabaseServerClient()

  // Get active rounds
  const { data: rounds } = await supabase
    .from("evaluation_rounds")
    .select("id, title")
    .eq("status", "active")
    .order("start_date", { ascending: false })

  // Get evaluatees
  const { data: evaluatees } = await supabase
    .from("users")
    .select("id, full_name, employee_id, department, position")
    .eq("role", "evaluatee")
    .eq("is_active", true)
    .order("full_name", { ascending: true })

  // Get evaluators
  const { data: evaluators } = await supabase
    .from("users")
    .select("id, full_name, employee_id, position")
    .eq("role", "evaluator")
    .eq("is_active", true)
    .order("full_name", { ascending: true })

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">มอบหมายกรรมการประเมินใหม่</h2>
        <p className="text-slate-600 mt-1">เลือกรอบการประเมิน ผู้รับการประเมิน และกรรมการประเมิน</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ข้อมูลการมอบหมาย</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateAssignmentForm rounds={rounds || []} evaluatees={evaluatees || []} evaluators={evaluators || []} />
        </CardContent>
      </Card>
    </div>
  )
}
