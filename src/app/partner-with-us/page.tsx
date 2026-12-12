import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import RoiCalculator from "@/components/RoiCalculator";
import { PARTNER_ROI_DATA } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Partner With Us & Live Dealer ROI Calculator",
  description:
    "Become a BISWAN ENERGY™ Retail Partner. View approved sales projections, dealer commission rates, non-fuel income estimates, Eight Pillars of Excellence, and Live ROI Calculator.",
  alternates: { canonical: "/partner-with-us" },
};

export default function PartnerWithUsPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 06 • Dealership Partnership"
        title="DEALER MARGIN, REVENUE & ROI MODEL"
        subtitle="Lucrative Multi-Fuel Commission Rates and Diversified Non-Fuel Income Streams."
        breadcrumb="Partner With Us"
      />

      {/* 1. Sales Projection & 2/3 Commission Tables */}
      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Table 1 */}
          <div>
            <span className="inline-block bg-[#0B2545] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-t">
              1. Sales Projection (Monthly &amp; Yearly)
            </span>
            <div className="overflow-x-auto bg-white border border-slate-200 rounded-b-md rounded-tr-md shadow-xs">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr className="bg-[#123B60] text-white text-xs sm:text-sm">
                    <th className="py-3 px-4 font-bold">Product</th>
                    <th className="py-3 px-4 font-bold text-right">
                      Daily Sale
                    </th>
                    <th className="py-3 px-4 font-bold text-right">
                      Monthly Sale (30 Days)
                    </th>
                    <th className="py-3 px-4 font-bold text-right">
                      Yearly Sale (12 Months)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {PARTNER_ROI_DATA.salesProjection.map((row) => (
                    <tr key={row.product} className="hover:bg-[#F4F7FA]">
                      <td className="py-3 px-4 font-bold text-[#0B2545]">
                        {row.product}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        {row.daily}
                      </td>
                      <td className="py-3 px-4 text-right text-slate-700">
                        {row.monthly}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-[#0B2545]">
                        {row.yearly}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Tables 2 & 3 Side-by-Side */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <span className="inline-block bg-[#0B2545] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-t">
                2. Dealer Commission Rate
              </span>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-b-md rounded-tr-md shadow-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#123B60] text-white text-xs sm:text-sm">
                      <th className="py-3 px-4 font-bold">Product</th>
                      <th className="py-3 px-4 font-bold text-right">
                        Normal Model
                      </th>
                      <th className="py-3 px-4 font-bold text-right">
                        CNG First
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {PARTNER_ROI_DATA.commissionRates.map((row) => (
                      <tr key={row.product}>
                        <td className="py-3 px-4 font-bold text-[#0B2545]">
                          {row.product}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">
                          {row.normal}
                        </td>
                        <td className="py-3 px-4 text-right font-semibold text-[#168477]">
                          {row.cngFirst}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <span className="inline-block bg-[#0B2545] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-t">
                3. Fuel Commission Income
              </span>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-b-md rounded-tr-md shadow-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#123B60] text-white text-xs sm:text-sm">
                      <th className="py-3 px-4 font-bold">Product</th>
                      <th className="py-3 px-4 font-bold text-right">
                        Monthly
                      </th>
                      <th className="py-3 px-4 font-bold text-right">Yearly</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {PARTNER_ROI_DATA.fuelCommissionIncome.map((row) => (
                      <tr key={row.product}>
                        <td className="py-3 px-4 font-bold text-[#0B2545]">
                          {row.product}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">
                          {row.monthly}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-700">
                          {row.yearly}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#FEF9EC] font-extrabold text-[#0B2545]">
                      <td className="py-3 px-4">Total Fuel Income</td>
                      <td className="py-3 px-4 text-right">
                        {PARTNER_ROI_DATA.totalFuelIncome.monthly}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {PARTNER_ROI_DATA.totalFuelIncome.yearly}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Table 4: Non-Fuel Income */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <span className="inline-block bg-[#0B2545] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-t">
                4. Non-Fuel Income (Minimum Estimate)
              </span>
              <div className="overflow-x-auto bg-white border border-slate-200 rounded-b-md rounded-tr-md shadow-xs">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-[#123B60] text-white text-xs sm:text-sm">
                      <th className="py-3 px-4 font-bold">Source</th>
                      <th className="py-3 px-4 font-bold text-right">
                        Monthly Income
                      </th>
                      <th className="py-3 px-4 font-bold text-right">
                        Yearly Income
                      </th>
                      <th className="py-3 px-4 font-bold">Remarks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {PARTNER_ROI_DATA.nonFuelIncome.map((row) => (
                      <tr key={row.source}>
                        <td className="py-2.5 px-4 font-semibold text-[#0B2545]">
                          • {row.source}
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-700">
                          {row.monthly}
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-700">
                          {row.yearly}
                        </td>
                        <td className="py-2.5 px-4 text-slate-600">
                          {row.remarks}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#FEF9EC] font-extrabold text-[#0B2545]">
                      <td className="py-3 px-4">• Total Non-Fuel Income</td>
                      <td className="py-3 px-4 text-right">
                        {PARTNER_ROI_DATA.totalNonFuelIncome.monthly}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {PARTNER_ROI_DATA.totalNonFuelIncome.yearly}
                      </td>
                      <td className="py-3 px-4">
                        {PARTNER_ROI_DATA.totalNonFuelIncome.remarks}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-md p-3 shadow-xs">
              <img
                src="/assets/fuels/mini-restaurant.jpg"
                alt="BISWAN ENERGY™ Resto-Café & Convenience Plaza"
                className="w-full h-56 object-cover rounded"
              />
              <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                Non-fuel retail facilities including Mini Restaurant, Service
                Station, Car Wash, Lubricants &amp; Convenience Store boost
                monthly profitability.
              </p>
            </div>
          </div>

          {/* Table 5: Total Estimated Net Income & ROI Summary */}
          <div>
            <span className="inline-block bg-[#0B2545] text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-t">
              5. Total Estimated Net Income &amp; ROI Summary
            </span>
            <div className="bg-white border border-slate-200 rounded-b-md rounded-tr-md p-6 shadow-xs space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="border border-slate-200 rounded-md overflow-hidden text-center">
                  <div className="bg-[#123B60] text-white py-2 font-bold text-sm">
                    Normal CNG Model
                  </div>
                  <div className="p-5">
                    <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                      {PARTNER_ROI_DATA.netIncomeSummary.normalHeadline}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {PARTNER_ROI_DATA.netIncomeSummary.normalSub}
                    </p>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-md overflow-hidden text-center">
                  <div className="bg-[#168477] text-white py-2 font-bold text-sm">
                    CNG First Model
                  </div>
                  <div className="p-5">
                    <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
                      {PARTNER_ROI_DATA.netIncomeSummary.cngFirstHeadline}
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      {PARTNER_ROI_DATA.netIncomeSummary.cngFirstSub}
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[540px]">
                  <thead>
                    <tr className="bg-[#123B60] text-white text-xs sm:text-sm">
                      <th className="py-3 px-4 font-bold">Particulars</th>
                      <th className="py-3 px-4 font-bold text-right">
                        Normal CNG Model
                      </th>
                      <th className="py-3 px-4 font-bold text-right">
                        CNG First Model
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {PARTNER_ROI_DATA.netIncomeSummary.rows.map((r) => (
                      <tr
                        key={r.particular}
                        className={
                          r.highlight
                            ? "bg-[#FEF9EC] font-extrabold text-[#0B2545]"
                            : ""
                        }
                      >
                        <td className="py-3 px-4">{r.particular}</td>
                        <td className="py-3 px-4 text-right">{r.normal}</td>
                        <td className="py-3 px-4 text-right">{r.cngFirst}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live ROI Calculator */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RoiCalculator />
        </div>
      </section>

      {/* Eight Pillars of Excellence */}
      <section className="py-14 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
              Partnership Advantages
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
              Eight Pillars of Excellence
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PARTNER_ROI_DATA.eightPillars.map((p) => (
              <div
                key={p.num}
                className="bg-white border border-slate-200 rounded-md p-5 shadow-xs"
              >
                <span className="text-xs font-extrabold text-[#168477]">
                  PILLAR {p.num}
                </span>
                <h3 className="font-heading font-bold text-base text-[#0B2545] mt-1">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white border border-[#E5AC35] rounded-md p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-1.5 text-sm text-[#0B2545]">
              <p className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#168477]" />
                Strong revenue potential from Fuel Commission + Non-Fuel Services
              </p>
              <p className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#168477]" />
                Attractive returns with diversified business model &amp; conservative approach
              </p>
            </div>
            <Link
              href="/apply-contact"
              className="bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-6 py-3 rounded-md text-sm inline-flex items-center gap-2 shrink-0"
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
