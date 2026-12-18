import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Eye, Users, Cpu, ShieldCheck, ArrowRight, Quote } from "lucide-react";
import PageHero from "@/components/PageHero";
import { ABOUT_CONTENT, COMPANY_INFO } from "@/data/biswanData";

export const metadata: Metadata = {
  title: "About Us & Leadership",
  description:
    "About BISWAN ENERGY™ — A Unit of Biswan Retail Energy Pvt. Ltd. Corporate overview, Managing Director Mr. S. K. Rajvanshi's message, core commitments, and six corporate milestones.",
  alternates: { canonical: "/about-us" },
};

const commitmentIcons = [Eye, Users, Cpu, ShieldCheck];

export default function AboutUsPage() {
  return (
    <div className="bg-white">
      <PageHero
        badge="Page 02 • Corporate Identity"
        title="About Us & Leadership"
        subtitle={ABOUT_CONTENT.heroSubtitle}
        breadcrumb="About Us"
      />

      {/* Corporate Overview + Original Brand Logo */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block bg-[#168477]/10 text-[#168477] font-bold text-xs uppercase tracking-wider px-3 py-1 rounded">
              Corporate Overview
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
              An Emerging &amp; Future-Focused Energy Enterprise
            </h2>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              {ABOUT_CONTENT.overviewParagraph1}
            </p>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              {ABOUT_CONTENT.overviewParagraph2}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F4F7FA] border border-slate-200 rounded-md p-6 text-center shadow-xs">
              <img
                src="/assets/logo/biswan-logo.jpg"
                alt="BISWAN ENERGY™ — efficient as ever Official Corporate Logo"
                className="w-full max-w-xs mx-auto rounded shadow-xs"
              />
              <p className="mt-4 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                {COMPANY_INFO.brandName} — {COMPANY_INFO.unitLine}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision & Core Commitment */}
      <section className="py-14 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mb-8">
            Our Vision &amp; Core Commitment
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_CONTENT.coreCommitments.map((item, idx) => {
              const Icon = commitmentIcons[idx] || ShieldCheck;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-md p-6 shadow-xs"
                >
                  <Icon className="w-8 h-8 text-[#123B60] mb-3" />
                  <h3 className="font-heading font-bold text-lg text-[#0B2545]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">BISWAN ENERGY™</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545] mt-2">Our Values</h2>
            <p className="text-slate-600 text-lg mt-3">Ten values, and what each one obliges us to do.</p>
            <p className="text-slate-600 mt-2 max-w-4xl">These values guide how we work. We expect our people to uphold them and put them into practice in our decisions and conduct.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              ["Integrity", "We conduct business honestly, ethically and responsibly. We honour our commitments and keep decisions transparent. Any statutory payment must be made through the proper channel against a receipt; demands for additional payments should be reported through appropriate channels."],
              ["Customer & partner first", "Our success depends on the success of our customers, dealers, investors and partners. We treat dealers and partners as long-term business associates and consider lasting value in our decisions."],
              ["Accountability", "Each person owns the responsibilities assigned to them and answers for the outcome. Authority may be delegated; accountability remains with the person responsible. Tasks should have a clearly assigned owner."],
              ["Operational excellence", "We pursue excellence through standardised systems, continuous improvement and disciplined execution. We work to apply consistent quality practices across our business."],
              ["Innovation", "We encourage creativity, research, technology adoption and process improvement as the energy industry evolves."],
              ["Sustainability", "We seek to support environmentally responsible energy solutions and India's transition toward renewable energy, resource efficiency and lower emissions."],
              ["Safety", "Safety is a core value. No operational objective should compromise the safety of employees, customers, contractors or communities. Work should stop when conditions are unsafe."],
              ["Teamwork", "Collaboration across teams helps produce stronger solutions. We value mutual respect, clear communication and cooperation."],
              ["Respect", "We treat every employee, dealer, customer, supplier and stakeholder with fairness, dignity and professionalism—in the office, at an outlet and on site."],
              ["Continuous improvement", "Everyone is encouraged to identify ways to improve our processes, systems and customer experience. Field feedback is valuable."],
            ].map(([title, description], i) => (
              <article key={title} className="bg-[#F4F7FA] border border-slate-200 rounded-md p-6 sm:p-7">
                <span className="text-xs font-extrabold tracking-widest text-[#168477]">VALUE {String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-heading text-xl font-extrabold text-[#0B2545] mt-2">{title}</h3>
                <p className="text-slate-600 leading-relaxed mt-3">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* The Eight Pillars We Build On */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">How we move forward</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545] mt-2">The Eight Pillars We Build On</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Business expansion", "Growing the outlet and plant network through structured dealership and partnership models."],
              ["Technology leadership", "Using automation and digital systems to improve efficiency and support scale."],
              ["Operational excellence", "Applying standard engineering, operating and quality systems across our business."],
              ["Dealer & partner success", "Providing business support, technical assistance and long-term relationship management."],
              ["Financial sustainability", "Practising sound financial management, disciplined capital allocation and sustainable growth."],
              ["Governance & compliance", "Working toward strong governance, legal compliance and ethical conduct."],
              ["People development", "Developing capable leaders and employees through continuous learning."],
              ["Sustainability & social responsibility", "Supporting renewable energy, responsible resource use and positive contributions to society."],
            ].map(([title, description], i) => (
              <article key={title} className="bg-white border border-slate-200 rounded-md p-6 shadow-xs">
                <span className="font-heading text-2xl font-extrabold text-[#E5AC35]">0{i + 1}</span>
                <h3 className="font-heading font-bold text-lg text-[#0B2545] mt-3">{title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Six Corporate Milestones */}
      <section className="py-16 bg-[#F4F7FA] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
              Corporate Trajectory
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
              Our Journey &amp; Milestones
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ABOUT_CONTENT.milestones.map((m) => (
              <div
                key={m.num}
                className="bg-white border border-slate-200 rounded-md p-6 shadow-xs flex gap-4 items-start"
              >
                <span className="font-heading text-2xl font-extrabold text-[#168477] shrink-0">
                  {m.num}
                </span>
                <div>
                  <h3 className="font-heading font-bold text-base text-[#0B2545]">
                    {m.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Message from the Managing Director */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B2545] text-white rounded-md p-8 sm:p-10 shadow-xl border-t-4 border-[#E5AC35]">
            <div className="flex flex-col md:flex-row gap-8 items-start">
              {/* Professional Placeholder Profile Badge (no invented photo) */}
              <div className="shrink-0 flex flex-col items-center text-center bg-white/5 border border-white/15 rounded-md p-5 w-full md:w-52">
                <div className="w-20 h-20 rounded-full bg-[#123B60] border-2 border-[#E5AC35] flex items-center justify-center font-heading font-extrabold text-2xl text-[#E5AC35]">
                  SKR
                </div>
                <p className="mt-3 font-heading font-bold text-base text-white">
                  {ABOUT_CONTENT.mdMessage.name}
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  {ABOUT_CONTENT.mdMessage.designation}
                </p>
              </div>

              <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2 text-[#E5AC35]">
                  <Quote className="w-6 h-6" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    Message from the Managing Director
                  </span>
                </div>

                <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                  {ABOUT_CONTENT.mdMessage.salutation}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 font-medium">
                  {ABOUT_CONTENT.mdMessage.intro}
                </p>
                {ABOUT_CONTENT.mdMessage.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-sm sm:text-base text-slate-300 leading-relaxed"
                  >
                    {p}
                  </p>
                ))}

                <div className="pt-4 border-t border-white/15 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <p className="text-xs text-slate-400">
                      {ABOUT_CONTENT.mdMessage.closing}
                    </p>
                    <p className="font-heading text-lg font-extrabold text-[#E5AC35] mt-0.5">
                      {ABOUT_CONTENT.mdMessage.name}
                    </p>
                    <p className="text-xs text-slate-300">
                      {ABOUT_CONTENT.mdMessage.designation}
                    </p>
                  </div>
                  <Link
                    href="/apply-contact"
                    className="inline-flex items-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-5 py-2.5 rounded-md text-sm transition-colors"
                  >
                    <span>Partner With Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
