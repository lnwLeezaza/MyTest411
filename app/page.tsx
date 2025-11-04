import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ClipboardCheck, Users, BarChart3, Shield } from "lucide-react"

export default function HomePage() {
  const features = [
    {
      icon: ClipboardCheck,
      title: "ระบบประเมินที่ครบถ้วน",
      description: "จัดการรอบการประเมิน เกณฑ์การประเมิน และติดตามผลได้อย่างมีประสิทธิภาพ",
    },
    {
      icon: Users,
      title: "จัดการผู้ใช้ 3 บทบาท",
      description: "HR, ผู้รับการประเมิน และกรรมการประเมิน มีหน้าที่และสิทธิ์ที่แตกต่างกัน",
    },
    {
      icon: BarChart3,
      title: "รายงานและวิเคราะห์",
      description: "สรุปผลการประเมิน วิเคราะห์ข้อมูล และส่งออกรายงานได้ง่าย",
    },
    {
      icon: Shield,
      title: "ปลอดภัยและเชื่อถือได้",
      description: "ระบบรักษาความปลอดภัยข้อมูลด้วย Authentication และ Authorization",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">ระบบประเมินผลการปฏิบัติงาน</h1>
          <Button asChild>
            <Link href="/login">เข้าสู่ระบบ</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">ระบบประเมินผลการปฏิบัติงาน</h2>
            <p className="text-xl text-slate-600">
              จัดการการประเมินผลการปฏิบัติงานของพนักงานอย่างมีประสิทธิภาพ
              <br />
              ด้วยระบบที่ครบถ้วน ใช้งานง่าย และปลอดภัย
            </p>
          </div>

          <div className="flex gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/login">เข้าสู่ระบบ</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/register">ลงทะเบียน</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardContent className="p-6 space-y-3">
                  <div className="p-3 bg-primary/10 rounded-lg w-fit">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t bg-white mt-16">
        <div className="container mx-auto px-4 py-8 text-center text-slate-600">
          <p>© 2025 ระบบประเมินผลการปฏิบัติงาน. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
