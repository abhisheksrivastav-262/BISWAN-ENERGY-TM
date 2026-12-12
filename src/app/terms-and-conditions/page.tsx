import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { COMPANY_INFO } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for using the BISWAN ENERGY™ Dealership & Corporate Portal.",
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Legal & Governance"
        title="Terms & Conditions"
        subtitle={`${COMPANY_INFO.brandName} — ${COMPANY_INFO.unitLine}`}
        breadcrumb="Terms & Conditions"
      />
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>
          By accessing {COMPANY_INFO.websiteDisplay}, you agree to these Terms
          and Conditions governed by Biswan Retail Energy Pvt. Ltd.
        </p>
        <h2 className="font-heading font-bold text-lg text-[#0B2545]">
          1. Dealership Application &amp; Selection
        </h2>
        <p>
          Submission of an online Expression of Interest (EOI) or application
          does not guarantee allotment of a Retail Outlet (RO) dealership. All
          allotments are subject to eligibility verification, physical site
          inspection, statutory NOCs, and execution of the formal 30-Year
          Dealership Agreement.
        </p>
        <h2 className="font-heading font-bold text-lg text-[#0B2545]">
          2. Official Communication Channels
        </h2>
        <p>
          Beware of fraudulent agencies. BISWAN ENERGY™ processes applications
          exclusively through {COMPANY_INFO.websiteDisplay} and official
          corporate email accounts ({COMPANY_INFO.email} /{" "}
          {COMPANY_INFO.dealerEmail}).
        </p>
      </section>
    </div>
  );
}
