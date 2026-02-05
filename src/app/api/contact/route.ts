import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    
    // Simulate validation and processing delay
    if (!data.name || !data.email || !data.message) {
        return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    console.log("Contact Submission:", data);

    // In a real app, send email via SendGrid/Mailgun here
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Internal Error" }, { status: 500 });
  }
}
