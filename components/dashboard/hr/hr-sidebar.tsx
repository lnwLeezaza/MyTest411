"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Calendar, Users, FileText, BarChart3, Settings } from "lucide-react"

const navigation = [
  { name: "ภาพรวม", href: "/dashboard/hr", icon: LayoutDashboard },
  { name: "รอบการประเมิน", href: "/dashboard/hr/rounds", icon: Calendar },
  { name: "มอบหมายกรรมการ", href: "/dashboard/hr/assignments", icon: Users },
  { name: "รายงาน", href: "/dashboard/hr/reports", icon: BarChart3 },
  { name: "จัดการผู้ใช้", href: "/dashboard/hr/users", icon: FileText },
  { name: "ตั้งค่า", href: "/dashboard/hr/settings", icon: Settings },
]

export function HRSidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-73px)]">
      <nav className="p-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "text-slate-700 hover:bg-slate-100",
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
