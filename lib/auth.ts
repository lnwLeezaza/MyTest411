export function getCurrentUser() {
  if (typeof window === "undefined") {
    return null
  }

  const userStr = localStorage.getItem("user")
  if (!userStr) {
    return null
  }

  try {
    return JSON.parse(userStr)
  } catch {
    return null
  }
}

export type UserRole = "hr" | "evaluatee" | "evaluator"

export function checkUserRole(allowedRoles: UserRole[]) {
  const user = getCurrentUser()

  if (!user) {
    return false
  }

  return allowedRoles.includes(user.role as UserRole)
}

export function logout() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user")
    window.location.href = "/login"
  }
}
