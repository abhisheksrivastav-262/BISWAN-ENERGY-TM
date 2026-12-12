import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { COMPANY_INFO } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy of BISWAN ENERGY™ (Biswan Retail Energy Pvt. Ltd.).",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Legal & Governance"
        title="Privacy Policy"
        subtitle={`${COMPANY_INFO.brandName} — ${COMPANY_INFO.unitLine}`}
        breadcrumb="Privacy Policy"
      />
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>
          Biswan Retail Energy Pvt. Ltd. (&quot;BISWAN ENERGY™&quot;) respects the
          privacy of all prospective dealership partners, job applicants, and
          website visitors.
        </p>
        <h2 className="font-heading font-bold text-lg text-[#0B2545]">
          1. Information We Collect
        </h2>
        <p>
          When you submit a Retail Outlet (RO) Dealership Application, Contact
          Enquiry, or Career Application, we collect the personal, professional,
          land, and supporting document details you voluntarily provide.
        </p>
        <h2 className="font-heading font-bold text-lg text-[#0B2545]">
          2. Use &amp; Protection of Information
        </h2>
        <p>
          Submitted information and documents are used strictly for dealership
          evaluation, site feasibility assessment, statutory compliance review,
          and official communication from {COMPANY_INFO.email} or{" "}
          {COMPANY_INFO.phone}. Applicant documents are stored securely and are
          never exposed publicly.
        </p>
        <h2 className="font-heading font-bold text-lg text-[#0B2545]">
          3. Contact for Privacy Queries
        </h2>
        <p>
          Registered Office: {COMPANY_INFO.registeredOffice.address}. Email:{" "}
          {COMPANY_INFO.email}.
        </p>
      </section>
    </div>
  );
}
