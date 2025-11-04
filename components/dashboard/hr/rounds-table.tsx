"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Edit, Eye, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { th } from "date-fns/locale"
import Link from "next/link"

interface Round {
  id: string
  title: string
  description: string
  start_date: string
  end_date: string
  evaluation_deadline: string
  status: string
  created_by: { full_name: string }
}

interface RoundsTableProps {
  rounds: Round[]
}

export function RoundsTable({ rounds }: RoundsTableProps) {
  const statusConfig = {
    draft: { label: "แบบร่าง", variant: "secondary" as const },
    active: { label: "เปิดใช้งาน", variant: "default" as const },
    completed: { label: "เสร็จสิ้น", variant: "success" as const },
    cancelled: { label: "ยกเลิก", variant: "destructive" as const },
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  ชื่อรอบการประเมิน
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  วันที่เริ่ม - สิ้นสุด
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  กำหนดส่งประเมิน
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  สถานะ
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-600 uppercase tracking-wider">
                  สร้างโดย
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-slate-600 uppercase tracking-wider">
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {rounds.length > 0 ? (
                rounds.map((round) => (
                  <tr key={round.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-900">{round.title}</div>
                      <div className="text-sm text-slate-500">{round.description}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {format(new Date(round.start_date), "d MMM yyyy", {
                        locale: th,
                      })}{" "}
                      -{" "}
                      {format(new Date(round.end_date), "d MMM yyyy", {
                        locale: th,
                      })}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {format(new Date(round.evaluation_deadline), "d MMM yyyy", { locale: th })}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={statusConfig[round.status as keyof typeof statusConfig].variant}>
                        {statusConfig[round.status as keyof typeof statusConfig].label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{round.created_by?.full_name}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/hr/rounds/${round.id}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm" asChild>
                          <Link href={`/dashboard/hr/rounds/${round.id}/edit`}>
                            <Edit className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                    ยังไม่มีรอบการประเมิน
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
