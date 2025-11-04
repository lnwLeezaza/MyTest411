import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { AssignmentsTable } from "@/components/dashboard/hr/assignments-table"

export default async function AssignmentsPage() {
  const supabase = await getSupabaseServerClient()

  const { data: assignments } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluatee:evaluatee_id(full_name, employee_id, department),
      evaluator:evaluator_id(full_name),
      round:round_id(title),
      assigned_by_user:assigned_by(full_name)
    `,
    )
    .order("assigned_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">มอบหมายกรรมการ</h2>
          <p className="text-slate-600 mt-1">จัดการการมอบหมายกรรมการประเมิน</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/hr/assignments/new">
            <Plus className="h-4 w-4 mr-2" />
            มอบหมายกรรมการใหม่
          </Link>
        </Button>
      </div>

      <AssignmentsTable assignments={assignments || []} />
    </div>
  )
}
