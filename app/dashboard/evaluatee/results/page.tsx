import { getCurrentUser } from "@/lib/auth"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

export default async function ResultsPage() {
  const user = await getCurrentUser()
  const supabase = await getSupabaseServerClient()

  if (!user) return null

  // Get completed evaluations with scores
  const { data: completedAssignments } = await supabase
    .from("evaluator_assignments")
    .select(
      `
      *,
      evaluator:evaluator_id(full_name, position),
      round:round_id(title),
      scores:evaluation_scores(
        *,
        criteria:criteria_id(criteria_name, max_score, category)
      )
    `,
    )
    .eq("evaluatee_id", user.id)
    .eq("status", "completed")
    .order("completed_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">ผลการประเมิน</h2>
        <p className="text-slate-600 mt-1">ดูผลการประเมินและคำแนะนำจากกรรมการ</p>
      </div>

      {completedAssignments && completedAssignments.length > 0 ? (
        <div className="space-y-6">
          {completedAssignments.map((assignment: any) => {
            const scores = assignment.scores || []
            const totalScore = scores.reduce((sum: number, s: any) => sum + s.score, 0)
            const maxScore = scores.reduce((sum: number, s: any) => sum + s.criteria.max_score, 0)
            const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0

            // Group scores by category
            const scoresByCategory = scores.reduce((acc: any, score: any) => {
              const category = score.criteria.category
              if (!acc[category]) acc[category] = []
              acc[category].push(score)
              return acc
            }, {})

            return (
              <Card key={assignment.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{assignment.round?.title}</CardTitle>
                      <p className="text-sm text-slate-600 mt-1">
                        ประเมินโดย: {assignment.evaluator?.full_name}
                        {assignment.evaluator?.position && ` (${assignment.evaluator.position})`}
                      </p>
                    </div>
                    <Badge variant="success">เสร็จสิ้น</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">คะแนนรวม</span>
                      <span className="text-2xl font-bold">
                        {totalScore} / {maxScore}
                      </span>
                    </div>
                    <Progress value={percentage} />
                    <p className="text-sm text-slate-600 text-right">{percentage.toFixed(1)}%</p>
                  </div>

                  {Object.entries(scoresByCategory).map(([category, categoryScores]: [string, any]) => (
                    <div key={category} className="space-y-3">
                      <h4 className="font-medium text-slate-900">{category}</h4>
                      <div className="space-y-2">
                        {categoryScores.map((score: any) => (
                          <div key={score.id} className="p-3 bg-slate-50 rounded-lg space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">{score.criteria.criteria_name}</span>
                              <span className="text-sm font-bold">
                                {score.score} / {score.criteria.max_score}
                              </span>
                            </div>
                            {score.comment && <p className="text-sm text-slate-600">{score.comment}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="text-xs text-slate-500">
                    ประเมินเมื่อ:{" "}
                    {new Date(assignment.completed_at).toLocaleDateString("th-TH", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12">
            <div className="text-center text-slate-500">ยังไม่มีผลการประเมิน</div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
