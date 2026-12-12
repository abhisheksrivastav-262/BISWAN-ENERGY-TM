import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowRight, PlayCircle } from "lucide-react";
import PageHero from "@/components/PageHero";
import { FUELS_MOBILITY_DATA } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Integrated Fuels & Mobility Solutions",
  description:
    "Explore BISWAN ENERGY™ multi-fuel ecosystem: BS-VI Petrol & Diesel, CNG Dispensers, EV Charging Points, Lubricants & Engine Oils, Mini Restaurant, and Service Centre.",
  alternates: { canonical: "/fuels-mobility" },
};

export default function FuelsMobilityPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 04 • Products & Services"
        title="Integrated Fuels & Mobility Solutions"
        subtitle="A comprehensive multi-fuel and convenience ecosystem for travelers, commercial fleets, and daily commuters."
        breadcrumb="Fuels & Mobility"
      />

      {/* Core Offerings Grid */}
      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
              Our Core Offerings
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
              Multi-Fuel, EV &amp; Highway Convenience Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FUELS_MOBILITY_DATA.coreOfferings.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-md overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="h-52 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#168477]">
                    {item.subtitle}
                  </p>
                  <h3 className="font-heading font-bold text-xl text-[#0B2545] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                  <ul className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-700">
                    {item.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#168477] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Fuel & EV Station Format + Video */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block bg-[#0B2545] text-[#E5AC35] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded">
              Fuel Models &amp; Station Formats
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              Multi-Fuel &amp; EV Stations (MS + HSD + CNG + EV)
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              Scalable Outlet Formats for Highway, Urban and Rural Locations
              engineered for safety, speed, and long-term operational reliability.
            </p>
            <ul className="space-y-3">
              {FUELS_MOBILITY_DATA.stationFormatHighlights.map((h) => (
                <li
                  key={h}
                  className="flex items-center gap-3 text-sm font-medium text-[#0B2545]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#168477] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link
                href="/retail-network"
                className="inline-flex items-center gap-2 bg-[#168477] hover:bg-[#126d62] text-white font-bold px-5 py-3 rounded-md text-sm transition-colors"
              >
                <span>Compare 4 Outlet Models</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#0B2545] p-3 rounded-md shadow-lg">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E5AC35] mb-2 px-1">
                <PlayCircle className="w-4 h-4" />
                <span>Integrated Station Forecourt &amp; Solar Canopy Tour</span>
              </div>
              <video
                controls
                poster="/assets/retail-network/station-aerial.jpg"
                className="w-full rounded bg-black aspect-video"
                preload="metadata"
              >
                <source
                  src="/assets/videos/station-model-tour.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Allied Retail & Traveler Convenience */}
      <section className="py-14 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-[#0B2545] mb-6">
            Allied Retail &amp; Traveler Convenience
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FUELS_MOBILITY_DATA.alliedConvenience.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-md p-5 shadow-xs"
              >
                <h3 className="font-heading font-bold text-base text-[#0B2545]">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
