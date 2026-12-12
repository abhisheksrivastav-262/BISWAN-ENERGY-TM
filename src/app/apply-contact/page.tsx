import React from "react";
import type { Metadata } from "next";
import { Building2, Headphones, Phone, Mail, Globe, MapPin, ShieldAlert } from "lucide-react";
import PageHero from "@/components/PageHero";
import DealershipApplicationForm from "@/components/DealershipApplicationForm";
import ContactEnquiryForm from "@/components/ContactEnquiryForm";
import { COMPANY_INFO } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Apply for Dealership & Corporate Contact",
  description:
    "Apply online for BISWAN ENERGY™ Retail Outlet (RO) Dealership. Registered Office: Janakpuri East, New Delhi – 110058 | Corporate Office: Lucknow, Uttar Pradesh | +91 94530 06299.",
  alternates: { canonical: "/apply-contact" },
};

export default async function ApplyContactPage({
  searchParams,
}: {
  searchParams: Promise<{ model?: string; state?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="bg-white">
      <PageHero
        badge="Page 10 • Dealership Portal"
        title="ONLINE DEALERSHIP APPLICATION PORTAL & CORPORATE CONTACT"
        subtitle="Submit your dealership expression of interest online or connect with our corporate offices."
        breadcrumb="Apply & Contact"
      />

      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Multi-Section Dealership Application Form */}
          <DealershipApplicationForm
            initialModel={params.model}
            initialState={params.state}
          />

          {/* Office & Help Desk Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-md p-6 shadow-xs space-y-3">
              <Building2 className="w-8 h-8 text-[#123B60]" />
              <h2 className="font-heading font-bold text-lg text-[#0B2545]">
                REGISTERED &amp; CORPORATE OFFICES
              </h2>
              <p className="text-xs font-bold uppercase tracking-wider text-[#168477]">
                {COMPANY_INFO.legalEntity}
              </p>
              <div className="text-sm text-slate-700 space-y-2 pt-1">
                <p>
                  <strong className="text-[#0B2545]">Registered Office:</strong>{" "}
                  {COMPANY_INFO.registeredOffice.address}
                </p>
                <p>
                  <strong className="text-[#0B2545]">Corporate Office:</strong>{" "}
                  {COMPANY_INFO.corporateOffice.address}
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 bg-[#0B2545] text-white text-xs font-bold px-4 py-2 rounded"
                >
                  <Phone className="w-3.5 h-3.5 text-[#E5AC35]" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="inline-flex items-center gap-1.5 border border-[#0B2545] text-[#0B2545] text-xs font-bold px-4 py-2 rounded"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{COMPANY_INFO.email}</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-md p-6 shadow-xs space-y-3">
              <Headphones className="w-8 h-8 text-[#168477]" />
              <h2 className="font-heading font-bold text-lg text-[#0B2545]">
                CORPORATE HELP DESK &amp; INQUIRIES
              </h2>
              <div className="text-sm text-slate-700 space-y-1.5">
                <p className="font-semibold text-[#0B2545]">
                  For Dealership &amp; Site Evaluation Queries:
                </p>
                <p>
                  <strong>Phone:</strong> {COMPANY_INFO.phone}
                </p>
                <p>
                  <strong>Operational Hours:</strong>{" "}
                  {COMPANY_INFO.operationalHours}
                </p>
                <p>
                  <strong>Email:</strong> {COMPANY_INFO.email} |{" "}
                  {COMPANY_INFO.dealerEmail}
                </p>
                <p className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4 text-[#168477]" />
                  <span>{COMPANY_INFO.websiteDisplay}</span>
                </p>
              </div>
              <div className="bg-[#FEF9EC] border border-[#E5AC35] rounded p-3 flex items-start gap-2 text-xs text-[#0B2545]">
                <ShieldAlert className="w-4 h-4 text-[#E5AC35] shrink-0 mt-0.5" />
                <p>
                  <strong>Warning Note:</strong> Beware of fraudulent agencies.
                  Biswan Energy only processes applications through our official
                  website and registered corporate accounts.
                </p>
              </div>
            </div>
          </div>

          {/* Google Maps + Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-md overflow-hidden shadow-xs">
              <div className="bg-[#0B2545] text-white px-5 py-3 flex items-center gap-2 text-sm font-bold">
                <MapPin className="w-4 h-4 text-[#E5AC35]" />
                <span>
                  Registered Office — Janakpuri East, New Delhi – 110058
                </span>
              </div>
              <iframe
                title="BISWAN ENERGY Registered Office Map"
                src="https://www.google.com/maps?q=Janakpuri+East,+New+Delhi+110058&output=embed"
                className="w-full h-72 border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="lg:col-span-6">
              <ContactEnquiryForm />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-md p-4 text-center text-sm font-medium text-[#0B2545]">
            <strong>Apply Online Today</strong> — Our Business Expansion Team
            will evaluate your proposal and reach out within 7–10 working days.
          </div>
        </div>
      </section>
    </div>
  );
}
