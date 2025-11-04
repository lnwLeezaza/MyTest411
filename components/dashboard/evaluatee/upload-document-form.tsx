"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Upload } from "lucide-react"

interface UploadDocumentFormProps {
  userId: string
  activeRounds: Array<{ id: string; title: string }>
}

export function UploadDocumentForm({ userId, activeRounds }: UploadDocumentFormProps) {
  const [formData, setFormData] = useState({
    roundId: "",
    documentType: "",
    description: "",
  })
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!file) {
      setError("กรุณาเลือกไฟล์")
      return
    }

    if (!formData.roundId) {
      setError("กรุณาเลือกรอบการประเมิน")
      return
    }

    // Check file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError("ไฟล์มีขนาดใหญ่เกิน 10MB")
      return
    }

    setLoading(true)

    try {
      const uploadFormData = new FormData()
      uploadFormData.append("file", file)
      uploadFormData.append("roundId", formData.roundId)
      uploadFormData.append("evaluateeId", userId)
      uploadFormData.append("documentType", formData.documentType)
      uploadFormData.append("description", formData.description)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: uploadFormData,
      })

      const result = await response.json()

      if (!response.ok) {
        setError(result.error || "เกิดข้อผิดพลาดในการอัปโหลดเอกสาร")
        return
      }

      // Reset form
      setFormData({ roundId: "", documentType: "", description: "" })
      setFile(null)

      // Reset file input
      const fileInput = document.getElementById("file") as HTMLInputElement
      if (fileInput) fileInput.value = ""

      router.refresh()
    } catch (err) {
      setError("เกิดข้อผิดพลาดในการอัปโหลดเอกสาร")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {activeRounds.length === 0 ? (
        <Alert>
          <AlertDescription>ไม่มีรอบการประเมินที่เปิดอยู่ในขณะนี้</AlertDescription>
        </Alert>
      ) : (
        <>
          <div className="space-y-2">
            <Label htmlFor="roundId">รอบการประเมิน *</Label>
            <Select
              value={formData.roundId}
              onValueChange={(value) => setFormData({ ...formData, roundId: value })}
              disabled={loading}
            >
              <SelectTrigger>
                <SelectValue placeholder="เลือกรอบการประเมิน" />
              </SelectTrigger>
              <SelectContent>
                {activeRounds.map((round) => (
                  <SelectItem key={round.id} value={round.id}>
                    {round.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="documentType">ประเภทเอกสาร *</Label>
            <Input
              id="documentType"
              value={formData.documentType}
              onChange={(e) => setFormData({ ...formData, documentType: e.target.value })}
              placeholder="เช่น ผลงาน, ใบรับรอง, รายงาน"
              required
              disabled={loading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">ไฟล์เอกสาร *</Label>
            <Input
              id="file"
              type="file"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              required
              disabled={loading}
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            />
            <p className="text-xs text-slate-500">รองรับไฟล์: PDF, Word, รูปภาพ (สูงสุด 10MB)</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">รายละเอียด</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="อธิบายเอกสารที่อัปโหลด"
              rows={3}
              disabled={loading}
            />
          </div>

          <Button type="submit" disabled={loading} className="w-full">
            <Upload className="h-4 w-4 mr-2" />
            {loading ? "กำลังอัปโหลด..." : "อัปโหลดเอกสาร"}
          </Button>
        </>
      )}
    </form>
  )
}
