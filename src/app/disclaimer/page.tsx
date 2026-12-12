import React from "react";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { COMPANY_INFO, PARTNER_ROI_DATA } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Financial, ROI, and regulatory disclaimer for BISWAN ENERGY™.",
};

export default function DisclaimerPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Legal & Governance"
        title="Disclaimer"
        subtitle={`${COMPANY_INFO.brandName} — ${COMPANY_INFO.unitLine}`}
        breadcrumb="Disclaimer"
      />
      <section className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
        <p>{PARTNER_ROI_DATA.roiDisclaimer}</p>
        <p>
          All plot dimensions, land areas, project costs, security deposits,
          70%–80% Bank/NBFC financing support, and 20-year post-commissioning
          refund norms are indicative planning standards and company-provided
          policy information, subject to applicable terms, conditions, and
          central/state/local government regulations.
        </p>
      </section>
    </div>
  );
}
