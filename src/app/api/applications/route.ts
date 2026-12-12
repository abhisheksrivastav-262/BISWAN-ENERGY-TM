import { NextRequest, NextResponse } from "next/server";
import {
  saveApplication,
  saveUploadedFile,
  type DealershipApplication,
} from "@/lib/storage";
import { sendApplicationEmails } from "@/lib/mailer";

function generateRefNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `BE-RO-${year}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const getStr = (key: string) =>
      String(formData.get(key) ?? "").trim();

    const fullName = getStr("fullName");
    const fatherName = getStr("fatherName");
    const dob = getStr("dob");
    const mobile = getStr("mobile");
    const whatsapp = getStr("whatsapp") || mobile;
    const email = getStr("email");
    const residentialAddress = getStr("residentialAddress");
    const city = getStr("city");
    const state = getStr("state");
    const pinCode = getStr("pinCode");

    const education = getStr("education");
    const occupation = getStr("occupation");
    const businessExperience = getStr("businessExperience");
    const businessEntityType = getStr("businessEntityType");

    const landOwnershipType = getStr("landOwnershipType");
    const siteLocation = getStr("siteLocation");
    const siteState = getStr("siteState");
    const district = getStr("district");
    const plotDimensions = getStr("plotDimensions");
    const landArea = getStr("landArea");
    const roadCategory = getStr("roadCategory");

    const preferredModel = getStr("preferredModel");
    const investmentCapacity = getStr("investmentCapacity");
    const financingRequirement = getStr("financingRequirement");
    const preferredContactTime = getStr("preferredContactTime");
    const message = getStr("message");
    const consent = getStr("consent");

    if (!fullName || !mobile || !email || !siteLocation || !preferredModel) {
      return NextResponse.json(
        { error: "Please complete all required application fields." },
        { status: 400 }
      );
    }

    if (!/^[6-9]\d{9}$/.test(mobile.replace(/\D/g, "").slice(-10))) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit Indian mobile number." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (consent !== "true") {
      return NextResponse.json(
        { error: "Please accept the declaration and privacy consent." },
        { status: 400 }
      );
    }

    const refNumber = generateRefNumber();
    const docFields = [
      "identityProof",
      "addressProof",
      "educationCertificate",
      "landDocument",
      "otherDocument",
    ];
    const documents: Record<string, string> = {};

    for (const field of docFields) {
      const file = formData.get(field);
      if (file instanceof File && file.size > 0) {
        if (file.size > 10 * 1024 * 1024) {
          return NextResponse.json(
            { error: `File ${field} exceeds 10MB limit.` },
            { status: 400 }
          );
        }
        documents[field] = await saveUploadedFile(refNumber, field, file);
      }
    }

    const application: DealershipApplication = {
      refNumber,
      createdAt: new Date().toISOString(),
      status: "Submitted",
      fullName,
      fatherName,
      dob,
      mobile,
      whatsapp,
      email,
      residentialAddress,
      city,
      state,
      pinCode,
      education,
      occupation,
      businessExperience,
      businessEntityType,
      landOwnershipType,
      siteLocation,
      siteState,
      district,
      plotDimensions,
      landArea,
      roadCategory,
      preferredModel,
      investmentCapacity,
      financingRequirement,
      preferredContactTime,
      message,
      documents,
      emailNotificationStatus: "smtp_not_configured",
    };

    application.emailNotificationStatus =
      await sendApplicationEmails(application);

    await saveApplication(application);

    return NextResponse.json(
      {
        success: true,
        refNumber: application.refNumber,
        createdAt: application.createdAt,
        emailNotificationStatus: application.emailNotificationStatus,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Application submission error:", err);
    return NextResponse.json(
      { error: "Failed to process dealership application. Please try again." },
      { status: 500 }
    );
  }
}
