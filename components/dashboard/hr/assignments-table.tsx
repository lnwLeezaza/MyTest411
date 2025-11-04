"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { th } from "date-fns/locale"

interface Assignment {
  id: string
  status: string
  assigned_at: string
  completed_at: string | null
  evaluatee: { full_name: string; employee_id: string; department: string }
  evaluator: { full_name: string }
  round: { title: string }
  assigned_by_user: { full_name: string }
}

interface AssignmentsTableProps {
  assignments: Assignment[]
}

export function AssignmentsTable({ assignments }: AssignmentsTableProps) {
  const statusConfig = {
    pending: { label: "รอดำเนินการ", variant: "secondary" as const },
    in_progress: { label: "กำลังดำเนินการ", variant: "default" as const },
    completed: { label: "เสร็จสิ้น", variant: "success" as const },
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  ผู้รับการประเมิน
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  กรรมการประเมิน
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  รอบการประเมิน
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  สถานะ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  มอบหมายโดย
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  วันที่มอบหมาย
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {assignments.length > 0 ? (
                assignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{assignment.evaluatee?.full_name}</div>
                      <div className="text-sm text-slate-500">
                        {assignment.evaluatee?.employee_id} • {assignment.evaluatee?.department}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{assignment.evaluator?.full_name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">{assignment.round?.title}</td>
                    <td className="px-6 py-4">
                      <Badge variant={statusConfig[assignment.status as keyof typeof statusConfig].variant}>
                        {statusConfig[assignment.status as keyof typeof statusConfig].label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{assignment.assigned_by_user?.full_name}</td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {format(new Date(assignment.assigned_at), "d MMM yyyy", {
                        locale: th,
                      })}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    ยังไม่มีการมอบหมาย
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
