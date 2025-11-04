import { put } from "@vercel/blob"
import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get("file") as File
    const roundId = formData.get("roundId") as string
    const evaluateeId = formData.get("evaluateeId") as string
    const documentType = formData.get("documentType") as string
    const description = formData.get("description") as string

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    // Upload to Vercel Blob
    const blob = await put(file.name, file, {
      access: "public",
    })

    // Save to database
    const supabase = await getSupabaseServerClient()
    const { data, error } = await supabase
      .from("documents")
      .insert({
        round_id: roundId,
        evaluatee_id: evaluateeId,
        document_type: documentType,
        file_name: file.name,
        file_url: blob.url,
        file_size: file.size,
        mime_type: file.type,
        description: description,
      })
      .select()
      .single()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 })
  }
}
