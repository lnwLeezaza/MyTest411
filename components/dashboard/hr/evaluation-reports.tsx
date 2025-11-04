"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useMemo } from "react"

interface EvaluationReportsProps {
  evaluations: any[]
}

export function EvaluationReports({ evaluations }: EvaluationReportsProps) {
  const reportData = useMemo(() => {
    // Calculate average scores by evaluatee
    const evaluateeScores = new Map<
      string,
      {
        evaluatee: any
        totalScore: number
        maxScore: number
        evaluationCount: number
      }
    >()

    evaluations.forEach((evaluation) => {
      const evaluateeId = evaluation.evaluatee_id
      const scores = evaluation.scores || []

      const totalScore = scores.reduce((sum: number, s: any) => {
        return sum + s.score * (s.criteria?.weight || 1)
      }, 0)

      const maxScore = scores.reduce((sum: number, s: any) => {
        return sum + s.criteria.max_score * (s.criteria?.weight || 1)
      }, 0)

      if (evaluateeScores.has(evaluateeId)) {
        const existing = evaluateeScores.get(evaluateeId)!
        existing.totalScore += totalScore
        existing.maxScore += maxScore
        existing.evaluationCount += 1
      } else {
        evaluateeScores.set(evaluateeId, {
          evaluatee: evaluation.evaluatee,
          totalScore,
          maxScore,
          evaluationCount: 1,
        })
      }
    })

    // Convert to array and calculate averages
    return Array.from(evaluateeScores.values())
      .map((data) => ({
        ...data,
        averageScore: data.totalScore / data.evaluationCount,
        averageMaxScore: data.maxScore / data.evaluationCount,
        percentage: data.maxScore > 0 ? (data.totalScore / data.maxScore) * 100 : 0,
      }))
      .sort((a, b) => b.percentage - a.percentage)
  }, [evaluations])

  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return { label: "ดีเยี่ยม", variant: "success" as const }
    if (percentage >= 80) return { label: "ดีมาก", variant: "default" as const }
    if (percentage >= 70) return { label: "ดี", variant: "secondary" as const }
    if (percentage >= 60) return { label: "พอใช้", variant: "secondary" as const }
    return { label: "ต้องปรับปรุง", variant: "destructive" as const }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>สรุปผลการประเมินรายบุคคล</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reportData.length > 0 ? (
              reportData.map((data, index) => {
                const performanceLevel = getPerformanceLevel(data.percentage)
                return (
                  <div key={data.evaluatee.id} className="p-4 border border-slate-200 rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl font-bold text-slate-400">#{index + 1}</span>
                          <div>
                            <div className="font-medium text-lg">{data.evaluatee.full_name}</div>
                            <div className="text-sm text-slate-600">
                              {data.evaluatee.position} • {data.evaluatee.department} • {data.evaluatee.employee_id}
                            </div>
                          </div>
                        </div>
                      </div>
                      <Badge variant={performanceLevel.variant}>{performanceLevel.label}</Badge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-slate-600">
                          คะแนนเฉลี่ย: {data.averageScore.toFixed(2)} / {data.averageMaxScore.toFixed(2)}
                        </span>
                        <span className="font-medium">{data.percentage.toFixed(1)}%</span>
                      </div>
                      <Progress value={data.percentage} />
                      <div className="text-xs text-slate-500">จำนวนการประเมิน: {data.evaluationCount} ครั้ง</div>
                    </div>
                  </div>
                )
              })
            ) : (
              <div className="text-center py-12 text-slate-500">ยังไม่มีข้อมูลการประเมินที่เสร็จสิ้น</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
