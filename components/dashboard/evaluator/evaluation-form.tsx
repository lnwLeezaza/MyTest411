"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Slider } from "@/components/ui/slider"

interface Criteria {
  id: string
  category: string
  criteria_name: string
  description: string
  max_score: number
  weight: number
}

interface ExistingScore {
  criteria_id: string
  score: number
  comment: string
}

interface EvaluationFormProps {
  assignmentId: string
  criteria: Criteria[]
  existingScores: ExistingScore[]
  assignmentStatus: string
}

export function EvaluationForm({ assignmentId, criteria, existingScores, assignmentStatus }: EvaluationFormProps) {
  const [scores, setScores] = useState<Record<string, { score: number; comment: string }>>({})
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  // Initialize scores from existing data
  useEffect(() => {
    const initialScores: Record<string, { score: number; comment: string }> = {}

    criteria.forEach((criterion) => {
      const existing = existingScores.find((s) => s.criteria_id === criterion.id)
      initialScores[criterion.id] = {
        score: existing?.score || 0,
        comment: existing?.comment || "",
      }
    })

    setScores(initialScores)
  }, [criteria, existingScores])

  const handleScoreChange = (criteriaId: string, score: number) => {
    setScores((prev) => ({
      ...prev,
      [criteriaId]: { ...prev[criteriaId], score },
    }))
  }

  const handleCommentChange = (criteriaId: string, comment: string) => {
    setScores((prev) => ({
      ...prev,
      [criteriaId]: { ...prev[criteriaId], comment },
    }))
  }

  const handleSaveDraft = async () => {
    setError("")
    setLoading(true)

    try {
      // Update assignment status to in_progress
      await supabase.from("evaluator_assignments").update({ status: "in_progress" }).eq("id", assignmentId)

      // Save scores
      const scoreRecords = Object.entries(scores).map(([criteriaId, data]) => ({
        assignment_id: assignmentId,
        criteria_id: criteriaId,
        score: data.score,
        comment: data.comment,
      }))

      // Delete existing scores and insert new ones
      await supabase.from("evaluation_scores").delete().eq("assignment_id", assignmentId)

      const { error: insertError } = await supabase.from("evaluation_scores").insert(scoreRecords)

      if (insertError) {
        setError("เกิดข้อผิดพลาดในการบันทึก")
        return
      }

      router.refresh()
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการบันทึก")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async () => {
    setError("")

    // Validate all scores are filled
    const allScored = criteria.every((c) => scores[c.id]?.score > 0)
    if (!allScored) {
      setError("กรุณาให้คะแนนทุกหัวข้อ")
      return
    }

    setLoading(true)

    try {
      // Save scores
      const scoreRecords = Object.entries(scores).map(([criteriaId, data]) => ({
        assignment_id: assignmentId,
        criteria_id: criteriaId,
        score: data.score,
        comment: data.comment,
      }))

      // Delete existing scores and insert new ones
      await supabase.from("evaluation_scores").delete().eq("assignment_id", assignmentId)

      await supabase.from("evaluation_scores").insert(scoreRecords)

      // Update assignment status to completed
      const { error: updateError } = await supabase
        .from("evaluator_assignments")
        .update({
          status: "completed",
          completed_at: new Date().toISOString(),
        })
        .eq("id", assignmentId)

      if (updateError) {
        setError("เกิดข้อผิดพลาดในการส่งผลการประเมิน")
        return
      }

      router.push("/dashboard/evaluator/completed")
      router.refresh()
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการส่งผลการประเมิน")
    } finally {
      setLoading(false)
    }
  }

  // Group criteria by category
  const criteriaByCategory = criteria.reduce(
    (acc, criterion) => {
      if (!acc[criterion.category]) {
        acc[criterion.category] = []
      }
      acc[criterion.category].push(criterion)
      return acc
    },
    {} as Record<string, Criteria[]>,
  )

  const isCompleted = assignmentStatus === "completed"

  return (
    <div className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {isCompleted && (
        <Alert>
          <AlertDescription>การประเมินนี้เสร็จสิ้นแล้ว คุณสามารถดูผลการประเมินได้</AlertDescription>
        </Alert>
      )}

      {Object.entries(criteriaByCategory).map(([category, categoryCriteria]) => (
        <div key={category} className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900 border-b pb-2">{category}</h3>

          {categoryCriteria.map((criterion) => (
            <div key={criterion.id} className="p-4 border border-slate-200 rounded-lg space-y-3">
              <div>
                <Label className="text-base font-medium">{criterion.criteria_name}</Label>
                <p className="text-sm text-slate-600 mt-1">{criterion.description}</p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>คะแนน</Label>
                  <span className="text-sm font-medium">
                    {scores[criterion.id]?.score || 0} / {criterion.max_score}
                  </span>
                </div>
                <Slider
                  value={[scores[criterion.id]?.score || 0]}
                  onValueChange={([value]) => handleScoreChange(criterion.id, value)}
                  max={criterion.max_score}
                  step={1}
                  disabled={isCompleted || loading}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <Label>ความคิดเห็น</Label>
                <Textarea
                  value={scores[criterion.id]?.comment || ""}
                  onChange={(e) => handleCommentChange(criterion.id, e.target.value)}
                  placeholder="แสดงความคิดเห็นเพิ่มเติม..."
                  rows={3}
                  disabled={isCompleted || loading}
                />
              </div>
            </div>
          ))}
        </div>
      ))}

      {!isCompleted && (
        <div className="flex gap-4 pt-4">
          <Button onClick={handleSaveDraft} variant="outline" disabled={loading}>
            {loading ? "กำลังบันทึก..." : "บันทึกแบบร่าง"}
          </Button>
          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "กำลังส่ง..." : "ส่งผลการประเมิน"}
          </Button>
        </div>
      )}
    </div>
  )
}
