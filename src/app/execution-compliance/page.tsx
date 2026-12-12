import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ShieldAlert, Wrench, ArrowRight, Info } from "lucide-react";
import PageHero from "@/components/PageHero";
import { EXECUTION_COMPLIANCE_DATA } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Project Execution & Statutory Compliance (11 NOCs)",
  description:
    "BISWAN ENERGY™ 8-step dealership onboarding roadmap, 11 statutory regulatory NOCs, company-supplied 20KL MS / 30KL HSD tanks & dispensers, and Dealer vs Company responsibilities.",
  alternates: { canonical: "/execution-compliance" },
};

export default function ExecutionCompliancePage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 09 • Execution & Compliance"
        title="ONBOARDING ROADMAP, COMPLIANCE & EQUIPMENT SUPPLY"
        subtitle="Step-by-Step Commissioning Workflow, 11 Statutory NOCs, and Company-Supplied Machinery."
        breadcrumb="Execution & Compliance"
      />

      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* 1. 8-Step Onboarding Flowchart */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-6">
              1. 8-Step Dealership Onboarding &amp; Project Execution Flow
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {EXECUTION_COMPLIANCE_DATA.eightStepOnboarding.map((s) => (
                <div
                  key={s.step}
                  className="bg-white border border-slate-200 border-t-4 border-t-[#E5AC35] rounded-md p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-heading font-extrabold text-sm text-[#168477]">
                      STAGE {s.step}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-base text-[#0B2545]">
                    {s.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Required 11 Regulatory NOCs */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-2">
              2. Required 11 Regulatory No-Objection Certificates (NOCs)
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              All retail outlets must secure statutory clearance from central,
              state, and local regulatory authorities (exact applicability
              depends on site location and road category):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXECUTION_COMPLIANCE_DATA.elevenNOCs.map((noc) => (
                <div
                  key={noc.num}
                  className="bg-white border border-slate-200 rounded-md p-4 shadow-xs flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded bg-[#0B2545] text-[#E5AC35] font-heading font-extrabold text-xs flex items-center justify-center shrink-0">
                    {noc.num}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#0B2545]">
                      {noc.authority}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">{noc.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Company-Supplied Machinery & Brand Infrastructure */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              3. Company-Supplied Machinery &amp; Brand Infrastructure
            </h2>
            <div className="bg-white border border-[#E5AC35] rounded-md p-6 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {EXECUTION_COMPLIANCE_DATA.companyMachinery.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <Wrench className="w-5 h-5 text-[#168477] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-sm text-[#0B2545]">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Dealer vs Company Responsibilities Table */}
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              4. Dealer vs. Company Responsibility Matrix
            </h2>
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-md shadow-xs">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="bg-[#0B2545] text-white text-xs sm:text-sm">
                    <th className="py-3.5 px-4 font-bold w-44">Domain</th>
                    <th className="py-3.5 px-4 font-bold">
                      Dealer Responsibilities
                    </th>
                    <th className="py-3.5 px-4 font-bold">
                      Company Responsibilities (Biswan Retail Energy Pvt. Ltd.)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {EXECUTION_COMPLIANCE_DATA.responsibilities.map((row) => (
                    <tr key={row.area} className="hover:bg-[#F4F7FA]">
                      <td className="py-3.5 px-4 font-bold text-[#0B2545]">
                        {row.area}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        {row.dealer}
                      </td>
                      <td className="py-3.5 px-4 text-slate-700">
                        {row.company}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Compliance Note & CTA */}
          <div className="bg-[#123B60] text-white rounded-md p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#E5AC35] shrink-0 mt-0.5" />
              <p className="text-sm sm:text-base font-medium">
                Dedicated compliance &amp; engineering support team to assist
                dealers at every step from application to launch.
              </p>
            </div>
            <Link
              href="/apply-contact"
              className="bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-5 py-2.5 rounded text-sm inline-flex items-center gap-2 shrink-0"
            >
              <span>Apply for Dealership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
