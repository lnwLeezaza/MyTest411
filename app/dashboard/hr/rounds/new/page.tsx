import { CreateRoundForm } from "@/components/dashboard/hr/create-round-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function NewRoundPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">สร้างรอบการประเมินใหม่</h2>
        <p className="text-slate-600 mt-1">กรอกข้อมูลเพื่อสร้างรอบการประเมินผลการปฏิบัติงาน</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ข้อมูลรอบการประเมิน</CardTitle>
        </CardHeader>
        <CardContent>
          <CreateRoundForm />
        </CardContent>
      </Card>
    </div>
  )
}
