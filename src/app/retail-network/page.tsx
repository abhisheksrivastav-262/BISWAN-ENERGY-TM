import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import {
  RETAIL_NETWORK_MODELS,
  SITE_SELECTION_PARAMETERS,
} from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Our Retail Outlet Models & Land Requirements",
  description:
    "Four scalable BISWAN ENERGY™ Retail Outlet models: NH Mega Plaza (45,200 sq. ft.), SH Highway Prime (32,200 sq. ft.), Prime City Station, and Gramin Shakti Center (26,640 sq. ft.).",
  alternates: { canonical: "/retail-network" },
};

export default function RetailNetworkPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 05 • Retail Network"
        title="Our Retail Outlet Models & Land Requirements"
        subtitle="Four Scalable Station Formats Designed for National Highways, State Highways, Urban Hubs & Rural Markets."
        breadcrumb="Retail Network"
      />

      {/* Intro Banner */}
      <section className="py-10 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 border-l-4 border-l-[#E5AC35] rounded-md p-5 text-sm sm:text-base text-slate-700 shadow-xs">
            <strong className="text-[#0B2545]">
              Biswan Energy Pvt. Ltd.
            </strong>{" "}
            offers four types of Retail Outlet models. Plot size and facilities
            are decided based on road category, traffic, local demand, and land
            availability.
          </div>
        </div>
      </section>

      {/* 4 Retail Outlet Cards */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {RETAIL_NETWORK_MODELS.map((model) => (
            <div
              key={model.id}
              className="border border-slate-200 rounded-md overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col bg-white"
            >
              <div className="bg-[#0B2545] text-white px-5 py-3.5 flex items-center justify-between">
                <h2 className="font-heading font-bold text-base sm:text-lg">
                  {model.fullTitle}
                </h2>
                <span className="bg-[#E5AC35] text-[#0B2545] text-xs font-extrabold px-2.5 py-1 rounded shrink-0">
                  {model.projectCost}
                </span>
              </div>

              <div className="h-56 overflow-hidden bg-slate-100">
                <img
                  src={model.image}
                  alt={model.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2.5 text-sm">
                  <p>
                    <strong className="text-[#0B2545]">Plot Size:</strong>{" "}
                    <span className="text-slate-700">{model.dimensions}</span>
                  </p>
                  <p>
                    <strong className="text-[#0B2545]">Area:</strong>{" "}
                    <span className="text-slate-700">{model.area}</span>
                  </p>
                  <p>
                    <strong className="text-[#0B2545]">Facilities:</strong>{" "}
                    <span className="text-slate-700">{model.facilities}</span>
                  </p>
                  <p>
                    <strong className="text-[#0B2545]">Ideal Location:</strong>{" "}
                    <span className="text-slate-600">{model.idealLocation}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/investment-finance"
                    className="text-xs font-bold text-[#123B60] hover:text-[#168477]"
                  >
                    View Financial Breakdown →
                  </Link>
                  <Link
                    href={`/apply-contact?model=${encodeURIComponent(model.name)}`}
                    className="bg-[#168477] hover:bg-[#126d62] text-white text-xs font-bold px-4 py-2 rounded transition-colors"
                  >
                    Apply for This Model
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-14 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mb-6">
            Retail Outlet Model Comparison
          </h2>

          <div className="overflow-x-auto bg-white border border-slate-200 rounded-md shadow-xs">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#0B2545] text-white text-xs sm:text-sm">
                  <th className="py-3.5 px-4 font-bold">Model</th>
                  <th className="py-3.5 px-4 font-bold">Plot Dimensions</th>
                  <th className="py-3.5 px-4 font-bold">Land Area</th>
                  <th className="py-3.5 px-4 font-bold">Facilities</th>
                  <th className="py-3.5 px-4 font-bold text-right">
                    Project Cost
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {RETAIL_NETWORK_MODELS.map((m) => (
                  <tr key={m.id} className="hover:bg-[#F4F7FA]">
                    <td className="py-3.5 px-4 font-bold text-[#0B2545]">
                      {m.name}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {m.dimensions}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">{m.area}</td>
                    <td className="py-3.5 px-4 text-slate-700">
                      {m.facilities}
                    </td>
                    <td className="py-3.5 px-4 text-right font-extrabold text-[#168477]">
                      {m.projectCost}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Site Selection Parameters & Important Note */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="border border-slate-200 rounded-md p-6 sm:p-8 bg-white shadow-xs">
            <span className="inline-block bg-[#0B2545] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded mb-4">
              Site Selection Parameters
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {SITE_SELECTION_PARAMETERS.map((param) => (
                <div
                  key={param}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#E5AC35] shrink-0 mt-0.5" />
                  <span>{param}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#FEF9EC] border border-[#E5AC35] rounded-md p-5 flex items-start gap-3 text-sm text-[#0B2545]">
            <AlertTriangle className="w-5 h-5 text-[#E5AC35] shrink-0 mt-0.5" />
            <p>
              <strong>IMPORTANT NOTE:</strong> All plot dimensions and areas are
              indicative planning standards. Final land requirements, layout,
              access permissions, and construction will be subject to applicable
              government regulations.
            </p>
          </div>

          <div className="text-center pt-2">
            <Link
              href="/partner-with-us"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#123B60] text-white font-bold px-6 py-3 rounded-md text-sm transition-colors"
            >
              <span>Calculate Dealership ROI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
