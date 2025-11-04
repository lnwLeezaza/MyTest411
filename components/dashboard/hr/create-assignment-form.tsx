"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Checkbox } from "@/components/ui/checkbox"

interface CreateAssignmentFormProps {
  rounds: Array<{ id: string; title: string }>
  evaluatees: Array<{
    id: string
    full_name: string
    employee_id: string
    department: string
    position: string
  }>
  evaluators: Array<{
    id: string
    full_name: string
    employee_id: string
    position: string
  }>
}

export function CreateAssignmentForm({ rounds, evaluatees, evaluators }: CreateAssignmentFormProps) {
  const [roundId, setRoundId] = useState("")
  const [selectedEvaluatees, setSelectedEvaluatees] = useState<string[]>([])
  const [selectedEvaluators, setSelectedEvaluators] = useState<string[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!roundId) {
      setError("กรุณาเลือกรอบการประเมิน")
      return
    }

    if (selectedEvaluatees.length === 0) {
      setError("กรุณาเลือกผู้รับการประเมินอย่างน้อย 1 คน")
      return
    }

    if (selectedEvaluators.length === 0) {
      setError("กรุณาเลือกกรรมการประเมินอย่างน้อย 1 คน")
      return
    }

    setLoading(true)

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setError("กรุณาเข้าสู่ระบบใหม่")
        return
      }

      // Create assignments for each combination
      const assignments = []
      for (const evaluateeId of selectedEvaluatees) {
        for (const evaluatorId of selectedEvaluators) {
          assignments.push({
            round_id: roundId,
            evaluatee_id: evaluateeId,
            evaluator_id: evaluatorId,
            assigned_by: user.id,
            status: "pending",
          })
        }
      }

      const { error: insertError } = await supabase.from("evaluator_assignments").insert(assignments)

      if (insertError) {
        setError("เกิดข้อผิดพลาดในการมอบหมาย: " + insertError.message)
        return
      }

      router.push("/dashboard/hr/assignments")
      router.refresh()
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการมอบหมาย")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="space-y-2">
        <Label htmlFor="roundId">รอบการประเมิน *</Label>
        <Select value={roundId} onValueChange={setRoundId} disabled={loading}>
          <SelectTrigger>
            <SelectValue placeholder="เลือกรอบการประเมิน" />
          </SelectTrigger>
          <SelectContent>
            {rounds.map((round) => (
              <SelectItem key={round.id} value={round.id}>
                {round.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>ผู้รับการประเมิน *</Label>
        <div className="border border-slate-200 rounded-lg p-4 max-h-64 overflow-y-auto space-y-2">
          {evaluatees.map((evaluatee) => (
            <div key={evaluatee.id} className="flex items-center space-x-2">
              <Checkbox
                id={`evaluatee-${evaluatee.id}`}
                checked={selectedEvaluatees.includes(evaluatee.id)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedEvaluatees([...selectedEvaluatees, evaluatee.id])
                  } else {
                    setSelectedEvaluatees(selectedEvaluatees.filter((id) => id !== evaluatee.id))
                  }
                }}
                disabled={loading}
              />
              <label
                htmlFor={`evaluatee-${evaluatee.id}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {evaluatee.full_name} ({evaluatee.employee_id}) - {evaluatee.position}, {evaluatee.department}
              </label>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">เลือกแล้ว: {selectedEvaluatees.length} คน</p>
      </div>

      <div className="space-y-2">
        <Label>กรรมการประเมิน *</Label>
        <div className="border border-slate-200 rounded-lg p-4 max-h-64 overflow-y-auto space-y-2">
          {evaluators.map((evaluator) => (
            <div key={evaluator.id} className="flex items-center space-x-2">
              <Checkbox
                id={`evaluator-${evaluator.id}`}
                checked={selectedEvaluators.includes(evaluator.id)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedEvaluators([...selectedEvaluators, evaluator.id])
                  } else {
                    setSelectedEvaluators(selectedEvaluators.filter((id) => id !== evaluator.id))
                  }
                }}
                disabled={loading}
              />
              <label
                htmlFor={`evaluator-${evaluator.id}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                {evaluator.full_name} ({evaluator.employee_id}) - {evaluator.position}
              </label>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">เลือกแล้ว: {selectedEvaluators.length} คน</p>
      </div>

      <Alert>
        <AlertDescription>
          จะมีการสร้างการมอบหมาย {selectedEvaluatees.length} x {selectedEvaluators.length} ={" "}
          {selectedEvaluatees.length * selectedEvaluators.length} รายการ
        </AlertDescription>
      </Alert>

      <div className="flex gap-4">
        <Button type="submit" disabled={loading}>
          {loading ? "กำลังมอบหมาย..." : "มอบหมายกรรมการ"}
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()} disabled={loading}>
          ยกเลิก
        </Button>
      </div>
    </form>
  )
}
