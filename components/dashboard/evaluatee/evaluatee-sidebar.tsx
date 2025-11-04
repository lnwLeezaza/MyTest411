"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, FileUp, BarChart3, Calendar } from "lucide-react"

const navigation = [
  { name: "ภาพรวม", href: "/dashboard/evaluatee", icon: LayoutDashboard },
  { name: "รอบการประเมิน", href: "/dashboard/evaluatee/rounds", icon: Calendar },
  { name: "อัปโหลดเอกสาร", href: "/dashboard/evaluatee/documents", icon: FileUp },
  { name: "ผลการประเมิน", href: "/dashboard/evaluatee/results", icon: BarChart3 },
]

export function EvaluateeSidebar() {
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
