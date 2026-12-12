import nodemailer from "nodemailer";
import { COMPANY_INFO } from "@/data/biswanData";
import type { DealershipApplication } from "./storage";

export async function sendApplicationEmails(
  app: DealershipApplication
): Promise<"sent" | "smtp_not_configured" | "failed"> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM || COMPANY_INFO.email;

  if (!host || !user || !pass) {
    return "smtp_not_configured";
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    // 1. Notify BISWAN ENERGY™ Corporate Desk
    await transporter.sendMail({
      from,
      to: COMPANY_INFO.email,
      subject: `New RO Dealership Application: ${app.refNumber} — ${app.fullName}`,
      text: [
        `New Retail Outlet (RO) Dealership Application Received`,
        `Reference Number: ${app.refNumber}`,
        `Applicant: ${app.fullName} (S/o / D/o: ${app.fatherName})`,
        `Mobile: ${app.mobile} | WhatsApp: ${app.whatsapp}`,
        `Email: ${app.email}`,
        `Preferred Model: ${app.preferredModel}`,
        `Site Location: ${app.siteLocation}, ${app.district}, ${app.siteState}`,
        `Plot Dimensions: ${app.plotDimensions} (${app.landArea})`,
        `Investment Capacity: ${app.investmentCapacity}`,
      ].join("\n"),
    });

    // 2. Acknowledge Applicant
    await transporter.sendMail({
      from,
      to: app.email,
      subject: `BISWAN ENERGY™ Dealership Application Received — Ref: ${app.refNumber}`,
      text: [
        `Dear ${app.fullName},`,
        ``,
        `Thank you for submitting your Retail Outlet (RO) Dealership Application with BISWAN ENERGY™ (A Unit of Biswan Retail Energy Pvt. Ltd.).`,
        ``,
        `Your Application Reference Number is: ${app.refNumber}`,
        `Preferred Retail Outlet Model: ${app.preferredModel}`,
        `Proposed Site: ${app.siteLocation}, ${app.district}, ${app.siteState}`,
        ``,
        `Our Business Expansion Team will review your proposal and contact you within 7–10 working days.`,
        ``,
        `Warm regards,`,
        `BISWAN ENERGY™ — Dealership Desk`,
        `Phone: ${COMPANY_INFO.phone} | Email: ${COMPANY_INFO.email}`,
      ].join("\n"),
    });

    return "sent";
  } catch (err) {
    console.error("SMTP email error:", err);
    return "failed";
  }
}
