import { NextRequest, NextResponse } from "next/server";
import { saveContactEnquiry } from "@/lib/storage";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const subject = String(body.subject || "General Enquiry").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in all required contact fields." },
        { status: 400 }
      );
    }

    const id = `ENQ-${Date.now()}`;
    await saveContactEnquiry({
      id,
      createdAt: new Date().toISOString(),
      name,
      phone,
      email,
      subject,
      message,
    });

    return NextResponse.json({ success: true, id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to submit enquiry right now." },
      { status: 500 }
    );
  }
}
