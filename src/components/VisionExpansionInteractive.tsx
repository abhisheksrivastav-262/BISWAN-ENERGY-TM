"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, TrendingUp } from "lucide-react";
import { VISION_GROWTH_DATA } from "@/data/biswanData";

export default function VisionExpansionInteractive() {
  const [selectedState, setSelectedState] = useState<string>("Uttar Pradesh");

  return (
    <div className="space-y-12">
      {/* Phase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {VISION_GROWTH_DATA.phases.map((p, idx) => (
          <div
            key={p.phase}
            className="bg-white border border-slate-200 rounded-md p-6 shadow-xs hover:shadow-md transition-shadow border-t-4 border-t-[#168477]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#168477]">
                Phase 0{idx + 1}
              </span>
              <span className="bg-[#0B2545] text-[#E5AC35] text-xs font-extrabold px-2.5 py-1 rounded">
                {p.newROs.toLocaleString("en-IN")} ROs
              </span>
            </div>
            <h3 className="font-heading font-bold text-lg text-[#0B2545]">
              {p.phase}
            </h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              {p.coverage}
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-slate-500">Monthly MS+HSD</p>
                <p className="font-bold text-[#0B2545]">{p.monthlyFuel}</p>
              </div>
              <div>
                <p className="text-slate-500">Monthly CNG</p>
                <p className="font-bold text-[#168477]">{p.monthlyCNG}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive 11 Priority Expansion States */}
      <div className="bg-[#0B2545] text-white rounded-md p-6 sm:p-8 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-[#E5AC35] text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              <span>Phase 1 Priority Rollout</span>
            </div>
            <h3 className="font-heading text-2xl sm:text-3xl font-extrabold">
              11 Priority Expansion States &amp; Regions
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Select a priority region to view dealership availability and
              initiate your Retail Outlet Expression of Interest.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {VISION_GROWTH_DATA.priorityStates.map((st) => {
                const active = selectedState === st.name;
                return (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => setSelectedState(st.name)}
                    className={`px-3.5 py-2 rounded text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? "bg-[#E5AC35] text-[#0B2545]"
                        : "bg-white/10 text-white hover:bg-white/20 border border-white/15"
                    }`}
                  >
                    {st.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/10 border border-white/15 rounded-md p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#168477]">
              <TrendingUp className="w-5 h-5 text-[#E5AC35]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#E5AC35]">
                Selected Priority Region
              </span>
            </div>
            <h4 className="font-heading text-2xl font-extrabold text-white">
              {selectedState}
            </h4>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Eligible across NH Mega Plaza, SH Highway Prime, Prime City
              Station, and Gramin Shakti Center formats under Phase 1
              (2027–2028) expansion.
            </p>
            <Link
              href={`/apply-contact?state=${encodeURIComponent(selectedState)}`}
              className="inline-flex items-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-5 py-2.5 rounded-md text-sm transition-colors"
            >
              <span>Apply in {selectedState}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
