"use client"

import { useEffect, useState } from "react"
import { createBrowserClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { RoundsTable } from "@/components/dashboard/hr/rounds-table"

export default function RoundsPage() {
  const [rounds, setRounds] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchRounds() {
      const supabase = createBrowserClient()
      const { data } = await supabase
        .from("evaluation_rounds")
        .select(`
          *,
          created_by:users!evaluation_rounds_created_by_fkey(full_name)
        `)
        .order("created_at", { ascending: false })

      setRounds(data || [])
      setLoading(false)
    }

    fetchRounds()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">รอบการประเมิน</h2>
          <p className="text-slate-600 mt-1">จัดการรอบการประเมินผลการปฏิบัติงาน</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/hr/rounds/new">
            <Plus className="h-4 w-4 mr-2" />
            สร้างรอบการประเมินใหม่
          </Link>
        </Button>
      </div>

      <RoundsTable rounds={rounds} />
    </div>
  )
}
