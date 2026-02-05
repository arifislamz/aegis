import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const { username, password } = await request.json();

  if (username === "admin" && password === "aegis123") {
    // Set a simple cookie
    (await cookies()).set("admin_session", "true", { 
        httpOnly: true,
        path: "/",
        maxAge: 60 * 60 * 24 // 1 day
    });
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
