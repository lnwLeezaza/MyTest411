import { getCurrentUser } from "@/lib/auth"
import { getSupabaseServerClient } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UploadDocumentForm } from "@/components/dashboard/evaluatee/upload-document-form"
import { DocumentsList } from "@/components/dashboard/evaluatee/documents-list"

export default async function DocumentsPage() {
  const user = await getCurrentUser()
  const supabase = await getSupabaseServerClient()

  if (!user) return null

  // Get active rounds for document upload
  const { data: activeRounds } = await supabase
    .from("evaluation_rounds")
    .select("*")
    .eq("status", "active")
    .order("start_date", { ascending: false })

  // Get user's documents
  const { data: documents } = await supabase
    .from("documents")
    .select("*, round:round_id(title)")
    .eq("evaluatee_id", user.id)
    .order("uploaded_at", { ascending: false })

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">อัปโหลดเอกสาร</h2>
        <p className="text-slate-600 mt-1">อัปโหลดเอกสารประกอบการประเมินผลการปฏิบัติงาน</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>อัปโหลดเอกสารใหม่</CardTitle>
          </CardHeader>
          <CardContent>
            <UploadDocumentForm userId={user.id} activeRounds={activeRounds || []} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>เอกสารที่อัปโหลดแล้ว</CardTitle>
          </CardHeader>
          <CardContent>
            <DocumentsList documents={documents || []} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
