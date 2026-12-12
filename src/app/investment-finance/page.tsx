import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Landmark,
  FileCheck2,
  ArrowRight,
  Info,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  INVESTMENT_FINANCE_DATA,
  RETAIL_NETWORK_MODELS,
} from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Investment & Financing Opportunities",
  description:
    "Model-wise Project Cost & Security Structure for BISWAN ENERGY™ Retail Outlets: ₹3.20 Cr, ₹2.80 Cr, ₹2.50 Cr, ₹1.90 Cr. 70%–80% Bank/NBFC loan support and 20-year refundable security policy.",
  alternates: { canonical: "/investment-finance" },
};

const costNumericCr: Record<string, number> = {
  "nh-mega-plaza": 3.2,
  "sh-highway-prime": 2.8,
  "prime-city-station": 2.5,
  "gramin-shakti-center": 1.9,
};

export default function InvestmentFinancePage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 07 • Capital & Financing"
        title="MODEL-WISE PROJECT COST & SECURITY STRUCTURE"
        subtitle="Transparent Capital Allocation, Security Deposits, and NBFC / Bank Financing Support."
        breadcrumb="Investment & Finance"
      />

      {/* 4 Model Cost & Security Cards */}
      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {RETAIL_NETWORK_MODELS.map((m) => (
              <div
                key={m.id}
                className="bg-white border border-slate-200 rounded-md overflow-hidden shadow-xs"
              >
                <div className="bg-[#0B2545] text-white px-5 py-3.5 font-heading font-bold text-base sm:text-lg">
                  {m.number}. {m.name} Model
                </div>
                <div className="p-5 divide-y divide-slate-100 text-sm">
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-slate-600 font-medium">
                      Project Cost:
                    </span>
                    <span className="font-heading font-extrabold text-lg text-[#0B2545]">
                      {m.projectCost}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center">
                    <span className="text-slate-600 font-medium">
                      Total Security:
                    </span>
                    <span className="font-bold text-[#0B2545]">
                      {m.totalSecurity}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <span className="text-slate-600">
                      Non-Refundable (Agreement &amp; Survey):
                    </span>
                    <span className="font-semibold text-slate-800 shrink-0">
                      {m.nonRefundableSecurity}
                    </span>
                  </div>
                  <div className="py-2.5 flex justify-between items-center gap-4">
                    <span className="text-slate-600">
                      Refundable Security (20 Yrs Post-Commissioning):
                    </span>
                    <span className="font-bold text-[#168477] shrink-0">
                      {m.refundableSecurity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Visual Capital Comparison Bar Chart */}
          <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 shadow-xs">
            <h2 className="font-heading text-xl font-extrabold text-[#0B2545] mb-5">
              Project Cost &amp; 70%–80% Financing Split Comparison
            </h2>
            <div className="space-y-4">
              {RETAIL_NETWORK_MODELS.map((m) => {
                const cr = costNumericCr[m.id] || 2.0;
                const widthPct = Math.round((cr / 3.2) * 100);
                return (
                  <div key={m.id} className="space-y-1.5">
                    <div className="flex justify-between text-xs sm:text-sm font-semibold text-[#0B2545]">
                      <span>{m.name}</span>
                      <span>
                        {m.projectCost} (20–30% Equity • 70–80% Bank/NBFC Loan)
                      </span>
                    </div>
                    <div className="w-full h-4 bg-slate-100 rounded overflow-hidden">
                      <div
                        className="h-full flex"
                        style={{ width: `${widthPct}%` }}
                      >
                        <div
                          className="bg-[#E5AC35] h-full"
                          style={{ width: "25%" }}
                          title="20–30% Dealer Equity"
                        />
                        <div
                          className="bg-[#123B60] h-full"
                          style={{ width: "75%" }}
                          title="70–80% Bank/NBFC Loan Support"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap gap-6 text-xs text-slate-600">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-xs bg-[#E5AC35] inline-block" />
                20%–30% Dealer Equity
              </span>
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-xs bg-[#123B60] inline-block" />
                70%–80% Bank / NBFC Loan Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Cost Heads, Financing & Refund Policy */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-[#0B2545] text-white text-center py-3 px-4 rounded-md font-heading font-bold text-sm sm:text-base uppercase tracking-wider border-b-4 border-[#E5AC35]">
            Project Cost Heads, Financing &amp; Refund Policy
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-slate-200 border-t-4 border-t-[#E5AC35] rounded-md p-6 shadow-xs">
              <Building2 className="w-8 h-8 text-[#123B60] mb-3" />
              <h3 className="font-heading font-bold text-lg text-[#0B2545] mb-3">
                Major Cost Heads
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {INVESTMENT_FINANCE_DATA.majorCostHeads.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 border-t-4 border-t-[#168477] rounded-md p-6 shadow-xs">
              <Landmark className="w-8 h-8 text-[#168477] mb-3" />
              <h3 className="font-heading font-bold text-lg text-[#0B2545] mb-3">
                70%–80% Bank / NBFC Loan
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {INVESTMENT_FINANCE_DATA.loanSupport.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="border border-slate-200 border-t-4 border-t-[#123B60] rounded-md p-6 shadow-xs">
              <FileCheck2 className="w-8 h-8 text-[#E5AC35] mb-3" />
              <h3 className="font-heading font-bold text-lg text-[#0B2545] mb-3">
                20-Year Refundable Policy
              </h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {INVESTMENT_FINANCE_DATA.refundPolicy.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-[#FEF9EC] border border-[#E5AC35] rounded-md p-4 flex items-start gap-3 text-xs sm:text-sm text-[#0B2545]">
            <Info className="w-5 h-5 text-[#E5AC35] shrink-0 mt-0.5" />
            <p>
              <strong>Financial &amp; Policy Disclaimer:</strong> Project costs,
              security deposit structures, 70%–80% Bank/NBFC financing
              assistance, and the 20-year post-commissioning refund policy are
              company-provided policy information, subject to applicable terms
              and conditions, bank/NBFC credit appraisal, and the executed
              30-Year Dealership Agreement.
            </p>
          </div>

          {/* Bottom CTA */}
          <div className="bg-[#F4F7FA] border border-slate-200 rounded-md p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-heading font-bold text-lg text-[#0B2545]">
                Ready to partner with Biswan Energy?
              </h3>
              <p className="text-sm text-slate-600">
                Apply for dealership today and explore our bank/NBFC financing
                support.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/partner-with-us#roi-calculator"
                className="border border-[#0B2545] text-[#0B2545] hover:bg-white font-semibold px-5 py-2.5 rounded-md text-sm"
              >
                Calculate My Investment
              </Link>
              <Link
                href="/apply-contact"
                className="bg-[#0B2545] hover:bg-[#123B60] text-white font-bold px-5 py-2.5 rounded-md text-sm inline-flex items-center gap-2"
              >
                <span>Apply Online</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
