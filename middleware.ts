import { NextResponse, type NextRequest } from "next/server"

export async function middleware(request: NextRequest) {
  // For production, implement proper server-side session management with cookies/JWT

  const response = NextResponse.next()

  // Allow all requests to pass through
  // Authentication is handled client-side via localStorage
  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
