import { NextRequest, NextResponse } from "next/server";
import { saveCareerApplication, saveUploadedFile } from "@/lib/storage";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const fullName = String(formData.get("fullName") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const appliedRole = String(formData.get("appliedRole") || "").trim();
    const preferredLocation = String(
      formData.get("preferredLocation") || ""
    ).trim();
    const totalExperience = String(
      formData.get("totalExperience") || ""
    ).trim();

    if (!fullName || !phone || !email || !appliedRole) {
      return NextResponse.json(
        { error: "Please complete all required job application fields." },
        { status: 400 }
      );
    }

    const id = `JOB-${Date.now()}`;
    let resumeFile: string | undefined;
    const file = formData.get("resume");
    if (file instanceof File && file.size > 0) {
      resumeFile = await saveUploadedFile(id, "resume", file);
    }

    await saveCareerApplication({
      id,
      createdAt: new Date().toISOString(),
      fullName,
      phone,
      email,
      appliedRole,
      preferredLocation,
      totalExperience,
      resumeFile,
    });

    return NextResponse.json({ success: true, id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit job application." },
      { status: 500 }
    );
  }
}
