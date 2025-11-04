import { LogoutButton } from "@/components/auth/logout-button"
import { Bell, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface DashboardHeaderProps {
  user: {
    full_name: string
    email: string
    role: string
    position?: string
  }
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const roleLabels = {
    hr: "เจ้าหน้าที่ HR",
    evaluatee: "ผู้รับการประเมิน",
    evaluator: "กรรมการประเมิน",
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">ระบบประเมินผลการปฏิบัติงาน</h1>
          <p className="text-sm text-slate-600">{roleLabels[user.role as keyof typeof roleLabels]}</p>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <div className="text-left">
                  <div className="text-sm font-medium">{user.full_name}</div>
                  <div className="text-xs text-slate-600">{user.position}</div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>บัญชีของฉัน</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>{user.email}</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <LogoutButton />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
