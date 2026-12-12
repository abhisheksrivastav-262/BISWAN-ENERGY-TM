import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  COOKIE_NAME,
  createAdminToken,
  isAdminAuthenticated,
  isAdminConfigured,
} from "@/lib/adminAuth";

export async function GET() {
  const configured = isAdminConfigured();
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ configured, authenticated });
}

export async function POST(req: NextRequest) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Admin portal requires ADMIN_PASSWORD environment variable to be configured on the server.",
      },
      { status: 503 }
    );
  }

  const body = await req.json();
  const password = String(body.password || "");
  const expected = process.env.ADMIN_PASSWORD || "";

  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  const match = a.length === b.length && crypto.timingSafeEqual(a, b);

  if (!match) {
    return NextResponse.json(
      { error: "Invalid administrator password." },
      { status: 401 }
    );
  }

  const token = createAdminToken();
  const res = NextResponse.json({ success: true });
  if (token) {
    res.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
  }
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
