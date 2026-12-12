import React from "react";
import type { Metadata } from "next";
import { TrendingUp, Lightbulb, Award, Handshake } from "lucide-react";
import PageHero from "@/components/PageHero";
import CareersForm from "@/components/CareersForm";
import { CAREERS_POSITIONS } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "Careers at BISWAN ENERGY™",
  description:
    "Build the Future of Multi-Fuel & Mobility Retail with Biswan Retail Energy Pvt. Ltd. View open positions across Uttar Pradesh, Uttarakhand, Nagaland & New Delhi.",
  alternates: { canonical: "/careers" },
};

const whyJoin = [
  {
    icon: TrendingUp,
    title: "Rapid Growth & Scale",
    desc: "Be part of a 3,000+ retail outlet pan-India expansion.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Driven",
    desc: "Work on next-gen petrol, diesel, CNG, and EV charging.",
  },
  {
    icon: Award,
    title: "Professional Development",
    desc: "Structured training, meritocracy, and growth paths.",
  },
  {
    icon: Handshake,
    title: "Impactful Career",
    desc: "Contribute to nation-wide mobility and energy access.",
  },
];

export default function CareersPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Careers • Biswan Retail Energy Pvt. Ltd."
        title="CAREERS AT BISWAN ENERGY"
        subtitle="Build the Future of Multi-Fuel & Mobility Retail with Biswan Retail Energy Pvt. Ltd."
        breadcrumb="Careers"
      />

      <section className="py-14 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              WHY JOIN BISWAN ENERGY
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whyJoin.map((w) => {
                const Icon = w.icon;
                return (
                  <div
                    key={w.title}
                    className="bg-white border border-slate-200 rounded-md p-5 shadow-xs"
                  >
                    <Icon className="w-8 h-8 text-[#168477] mb-3" />
                    <h3 className="font-heading font-bold text-base text-[#0B2545]">
                      {w.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {w.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              CURRENT OPEN POSITIONS
            </h2>
            <div className="space-y-3">
              {CAREERS_POSITIONS.map((pos) => (
                <div
                  key={pos.title}
                  className="bg-white border border-slate-200 rounded-md p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="font-heading font-bold text-base text-[#0B2545]">
                      {pos.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      Experience: {pos.experience} | {pos.location}
                    </p>
                  </div>
                  <a
                    href="#job-application-form"
                    className="text-sm font-bold text-[#123B60] hover:text-[#168477] shrink-0"
                  >
                    Apply Now →
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div id="job-application-form">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0B2545] mb-5">
              ONLINE JOB APPLICATION FORM
            </h2>
            <CareersForm />
          </div>
        </div>
      </section>
    </div>
  );
}
