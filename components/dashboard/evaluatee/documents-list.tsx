import { FileText, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatDistanceToNow } from "date-fns"
import { th } from "date-fns/locale"

interface Document {
  id: string
  document_type: string
  file_name: string
  file_url: string
  file_size: number
  description: string
  uploaded_at: string
  round: { title: string }
}

interface DocumentsListProps {
  documents: Document[]
}

export function DocumentsList({ documents }: DocumentsListProps) {
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B"
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB"
    return (bytes / (1024 * 1024)).toFixed(1) + " MB"
  }

  return (
    <div className="space-y-3 max-h-[500px] overflow-y-auto">
      {documents.length > 0 ? (
        documents.map((doc) => (
          <div
            key={doc.id}
            className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <div className="p-2 bg-blue-100 rounded-lg">
              <FileText className="h-5 w-5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-sm truncate">{doc.file_name}</div>
              <div className="text-xs text-slate-600">{doc.document_type}</div>
              <div className="text-xs text-slate-500 mt-1">
                {doc.round?.title} • {formatFileSize(doc.file_size)} •{" "}
                {formatDistanceToNow(new Date(doc.uploaded_at), {
                  addSuffix: true,
                  locale: th,
                })}
              </div>
            </div>
            <Button variant="ghost" size="sm">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        ))
      ) : (
        <div className="text-center py-8 text-slate-500 text-sm">ยังไม่มีเอกสารที่อัปโหลด</div>
      )}
    </div>
  )
}
