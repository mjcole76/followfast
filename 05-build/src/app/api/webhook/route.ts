import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    console.log("New lead received:", data);
    
    // In a real app, we would store this lead in DB
    // and schedule the sequence using a background job (e.g. Inngest, Upstash, or Trigger.dev)
    // and send the instant response via Twilio/Resend.

    return NextResponse.json({ success: true, message: "Lead received and sequence scheduled." });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
