import React from "react";
import type { Metadata } from "next";
import {
  UserCheck,
  GraduationCap,
  Flag,
  Wallet,
  MapPin,
  Route,
  Ruler,
  AlertTriangle,
  Check,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import EligibilityInteractive from "@/components/EligibilityInteractive";
import { ELIGIBILITY_POLICY_DATA } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Dealership Eligibility & Policy",
  description:
    "BISWAN ENERGY™ Dealership Eligibility & Selection Policy: Age 21–60 years, min. 10th pass, 30-year lease/owned land norms, ₹11,000 + 18% GST (₹12,980) fee, and document checklist.",
  alternates: { canonical: "/eligibility-policy" },
};

const applicantIcons = [UserCheck, GraduationCap, Flag, Wallet];
const landIcons = [MapPin, Route, Ruler];

export default function EligibilityPolicyPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 08 • Policy & Criteria"
        title="DEALERSHIP ELIGIBILITY & SELECTION POLICY"
        subtitle="Transparent criteria, documentation guidelines, and land tenure norms for prospective partners."
        breadcrumb="Eligibility & Policy"
      />

      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 1. Applicant Eligibility Criteria */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              1. Applicant Eligibility Criteria
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ELIGIBILITY_POLICY_DATA.applicantCriteria.map((item, idx) => {
                const Icon = applicantIcons[idx] || UserCheck;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-slate-200 rounded-md p-5 shadow-xs"
                  >
                    <Icon className="w-8 h-8 text-[#123B60] mb-3" />
                    <h3 className="font-heading font-bold text-base text-[#0B2545]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 bg-white border border-slate-200 rounded-md p-5">
              <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#168477] mb-2">
                Eligible Business Entity Types (Subject to Company Policy)
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {ELIGIBILITY_POLICY_DATA.entityTypes.map((entity) => (
                  <span
                    key={entity}
                    className="bg-[#F4F7FA] border border-slate-200 px-3 py-1.5 rounded text-xs sm:text-sm font-medium text-[#0B2545]"
                  >
                    {entity}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 2. Land Criteria & Lease Policy */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              2. Land Criteria &amp; Lease Policy
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {ELIGIBILITY_POLICY_DATA.landCriteria.map((item, idx) => {
                const Icon = landIcons[idx] || MapPin;
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-slate-200 rounded-md p-5 shadow-xs"
                  >
                    <Icon className="w-8 h-8 text-[#168477] mb-3" />
                    <h3 className="font-heading font-bold text-base text-[#0B2545]">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Required Documents Table */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              3. Required Documents Checklist
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 bg-white border border-slate-200 rounded-md overflow-hidden shadow-xs">
              <div className="border-b md:border-b-0 md:border-r border-slate-200">
                <div className="bg-[#F4F7FA] px-5 py-3 font-heading font-bold text-sm text-[#0B2545] border-b border-slate-200">
                  Personal &amp; Financial Documents
                </div>
                <ul className="divide-y divide-slate-100 text-sm">
                  {ELIGIBILITY_POLICY_DATA.personalDocuments.map((doc) => (
                    <li key={doc} className="px-5 py-3 flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#168477] shrink-0 mt-0.5" />
                      <span className="text-slate-700">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="bg-[#F4F7FA] px-5 py-3 font-heading font-bold text-sm text-[#0B2545] border-b border-slate-200">
                  Land &amp; Legal Documents
                </div>
                <ul className="divide-y divide-slate-100 text-sm">
                  {ELIGIBILITY_POLICY_DATA.landDocuments.map((doc) => (
                    <li key={doc} className="px-5 py-3 flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#168477] shrink-0 mt-0.5" />
                      <span className="text-slate-700">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Application Fee Notice */}
          <div className="bg-[#EBF2FA] border border-[#123B60]/30 rounded-md p-5 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#E5AC35] shrink-0 mt-0.5" />
            <div className="text-sm text-[#0B2545]">
              <p className="font-extrabold">
                APPLICATION FEE: {ELIGIBILITY_POLICY_DATA.applicationFee}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 mt-1">
                {ELIGIBILITY_POLICY_DATA.applicationFeeNote}
              </p>
            </div>
          </div>

          {/* Interactive Eligibility Checker & Checklist */}
          <EligibilityInteractive />
        </div>
      </section>
    </div>
  );
}
