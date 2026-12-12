import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import VisionExpansionInteractive from "@/components/VisionExpansionInteractive";
import { VISION_GROWTH_DATA } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Vision & 2027–2031 Growth Strategy",
  description:
    "BISWAN ENERGY™ 5-Year Pan-India Expansion Plan (2027–2031) targeting 3,000 Retail Outlets across 11 Priority Regions, Phase 2, and Phase 3.",
  alternates: { canonical: "/vision-growth" },
};

export default function VisionGrowthPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 03 • Strategic Expansion"
        title="Vision & 2027–2031 Growth Strategy"
        subtitle="Building India's Premier Integrated Multi-Fuel & EV Retail Network (2027–2031) — Targeting 3,000 Retail Outlets."
        breadcrumb="Vision & Growth"
      />

      {/* Mission & Vision */}
      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-md p-7 shadow-xs border-l-4 border-l-[#168477]">
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-7 h-7 text-[#168477]" />
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                OUR MISSION
              </h2>
            </div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {VISION_GROWTH_DATA.mission}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-md p-7 shadow-xs border-l-4 border-l-[#E5AC35]">
            <div className="flex items-center gap-3 mb-3">
              <Eye className="w-7 h-7 text-[#E5AC35]" />
              <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545]">
                OUR VISION
              </h2>
            </div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {VISION_GROWTH_DATA.vision}
            </p>
          </div>
        </div>
      </section>

      {/* 5-Year Expansion & Sales Target Table */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              5-YEAR EXPANSION &amp; SALES TARGET (2027–2031)
            </h2>
            <p className="text-sm font-semibold text-[#168477] mt-2">
              {VISION_GROWTH_DATA.benchmarkLine}
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-md shadow-xs">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#0B2545] text-white text-xs sm:text-sm">
                  <th className="py-3.5 px-4 font-bold">Phase &amp; Timeline</th>
                  <th className="py-3.5 px-4 font-bold">Target Coverage</th>
                  <th className="py-3.5 px-4 font-bold text-right">New ROs</th>
                  <th className="py-3.5 px-4 font-bold text-right">
                    Monthly MS+HSD
                  </th>
                  <th className="py-3.5 px-4 font-bold text-right">
                    Monthly CNG
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {VISION_GROWTH_DATA.phases.map((row) => (
                  <tr key={row.phase} className="hover:bg-[#F4F7FA]">
                    <td className="py-3.5 px-4 font-bold text-[#0B2545]">
                      {row.phase}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {row.coverage}
                    </td>
                    <td className="py-3.5 px-4 text-right font-semibold text-[#0B2545]">
                      {row.newROs.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-700">
                      {row.monthlyFuel}
                    </td>
                    <td className="py-3.5 px-4 text-right text-slate-700">
                      {row.monthlyCNG}
                    </td>
                  </tr>
                ))}
                <tr className="bg-gradient-to-r from-[#0B2545] to-[#123B60] text-white font-bold">
                  <td className="py-4 px-4">{VISION_GROWTH_DATA.grandTotal.phase}</td>
                  <td className="py-4 px-4">
                    {VISION_GROWTH_DATA.grandTotal.coverage}
                  </td>
                  <td className="py-4 px-4 text-right text-[#E5AC35]">
                    {VISION_GROWTH_DATA.grandTotal.newROs}
                  </td>
                  <td className="py-4 px-4 text-right text-[#E5AC35]">
                    {VISION_GROWTH_DATA.grandTotal.monthlyFuel}
                  </td>
                  <td className="py-4 px-4 text-right text-[#E5AC35]">
                    {VISION_GROWTH_DATA.grandTotal.monthlyCNG}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-[#F4F7FA] border border-slate-200 rounded-md p-4 text-center text-sm font-semibold text-[#0B2545]">
            {VISION_GROWTH_DATA.annualPotentialNote}
          </div>

          {/* Interactive Phase Cards & 11 Priority States */}
          <VisionExpansionInteractive />

          <div className="text-center pt-4">
            <Link
              href="/retail-network"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#123B60] text-white font-bold px-6 py-3 rounded-md text-sm transition-colors"
            >
              <span>Explore Retail Outlet Models</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
