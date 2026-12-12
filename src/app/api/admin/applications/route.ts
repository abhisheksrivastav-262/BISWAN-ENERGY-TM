import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  getApplications,
  getUploadedFilePath,
  updateApplicationStatus,
  type DealershipApplication,
} from "@/lib/storage";

export async function GET(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const ref = searchParams.get("ref");
  const file = searchParams.get("file");

  // Secure document download
  if (ref && file) {
    try {
      const filePath = getUploadedFilePath(ref, file);
      const buffer = await fs.readFile(filePath);
      return new NextResponse(buffer, {
        headers: {
          "Content-Disposition": `attachment; filename="${file}"`,
          "Content-Type": "application/octet-stream",
        },
      });
    } catch {
      return NextResponse.json({ error: "Document not found" }, { status: 404 });
    }
  }

  const q = (searchParams.get("q") || "").toLowerCase();
  const statusFilter = searchParams.get("status") || "ALL";
  const format = searchParams.get("format");

  let apps = await getApplications();

  if (statusFilter !== "ALL") {
    apps = apps.filter((a) => a.status === statusFilter);
  }
  if (q) {
    apps = apps.filter(
      (a) =>
        a.refNumber.toLowerCase().includes(q) ||
        a.fullName.toLowerCase().includes(q) ||
        a.mobile.includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.siteLocation.toLowerCase().includes(q) ||
        a.siteState.toLowerCase().includes(q)
    );
  }

  if (format === "csv") {
    const headers = [
      "Ref Number",
      "Created At",
      "Status",
      "Full Name",
      "Mobile",
      "Email",
      "Preferred Model",
      "Site Location",
      "District",
      "State",
      "Plot Dimensions",
      "Investment Capacity",
    ];
    const escapeCsv = (val: string) =>
      `"${String(val || "").replace(/"/g, '""')}"`;
    const lines = [
      headers.join(","),
      ...apps.map((a) =>
        [
          a.refNumber,
          a.createdAt,
          a.status,
          a.fullName,
          a.mobile,
          a.email,
          a.preferredModel,
          a.siteLocation,
          a.district,
          a.siteState,
          a.plotDimensions,
          a.investmentCapacity,
        ]
          .map(escapeCsv)
          .join(",")
      ),
    ];

    return new NextResponse(lines.join("\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="biswan-applications-${Date.now()}.csv"`,
      },
    });
  }

  return NextResponse.json({ applications: apps });
}

export async function PATCH(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const refNumber = String(body.refNumber || "");
  const status = body.status as DealershipApplication["status"];

  const allowed: DealershipApplication["status"][] = [
    "Submitted",
    "Under Review",
    "Site Survey Scheduled",
    "Approved",
    "Rejected",
  ];
  if (!refNumber || !allowed.includes(status)) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const updated = await updateApplicationStatus(refNumber, status);
  if (!updated) {
    return NextResponse.json(
      { error: "Application not found" },
      { status: 404 }
    );
  }
  return NextResponse.json({ application: updated });
}
