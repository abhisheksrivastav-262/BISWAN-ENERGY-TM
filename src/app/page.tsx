import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Fuel,
  Zap,
  Utensils,
  TrendingUp,
  ShieldCheck,
  Building2,
  Calculator,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  COMPANY_INFO,
  EXECUTION_COMPLIANCE_DATA,
  FUELS_MOBILITY_DATA,
  HOMEPAGE_FAQS,
  PARTNER_ROI_DATA,
  RETAIL_NETWORK_MODELS,
  VISION_GROWTH_DATA,
} from "@/data/biswanData";
import FaqAccordion from "@/components/FaqAccordion";
import HomeHeroGallery from "@/components/HomeHeroGallery";

export const metadata: Metadata = {
  title:
    "BISWAN ENERGY™ — Powering India's Energy Future | Retail Outlet Dealership Portal",
  description:
    "BISWAN ENERGY™ (A Unit of Biswan Retail Energy Pvt. Ltd.) — Building a Smarter, Stronger and More Connected Energy Retail Network. Explore 3,000+ Retail Outlets, BS-VI Fuels, CNG & EV Charging.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* 1. HERO BANNER */}
      <section className="relative bg-[#0B2545] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/home/hero-station.jpg"
            alt="BISWAN ENERGY™ Modern Integrated Highway Retail Outlet"
            className="w-full h-full object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2545] via-[#0B2545]/85 to-[#0B2545]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-xs px-3.5 py-1.5 rounded text-xs sm:text-sm font-semibold text-[#E5AC35] mb-5">
                <span>{COMPANY_INFO.brandName}</span>
                <span className="text-white/50">|</span>
                <span className="italic text-white">{COMPANY_INFO.tagline}</span>
                <span className="text-white/50 hidden sm:inline">|</span>
                <span className="hidden sm:inline text-slate-200 font-normal">
                  {COMPANY_INFO.unitLine}
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.12] text-white">
                Powering India&apos;s Energy Future
              </h1>
              <p className="mt-4 text-base sm:text-lg lg:text-xl text-slate-200 font-medium leading-relaxed max-w-2xl">
                Building a Smarter, Stronger and More Connected Energy Retail
                Network. Empowering Entrepreneurs with India&apos;s Next-Generation
                Integrated Energy Network.
              </p>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  href="/retail-network"
                  className="inline-flex items-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-6 py-3.5 rounded-md text-sm sm:text-base transition-colors shadow-md"
                >
                  <span>Explore Our Network</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/apply-contact"
                  className="inline-flex items-center gap-2 bg-[#168477] hover:bg-[#126d62] text-white font-bold px-6 py-3.5 rounded-md text-sm sm:text-base transition-colors shadow-md"
                >
                  <span>Become a Dealer</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/partner-with-us#roi-calculator"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3.5 rounded-md text-sm sm:text-base transition-colors"
                >
                  <Calculator className="w-4 h-4 text-[#E5AC35]" />
                  <span>Calculate Your ROI</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HomeHeroGallery />
            </div>
          </div>

          {/* 3 Key Highlights Strip (from Page 01 reference) */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white text-[#0B2545] rounded-md p-6 border-t-4 border-[#E5AC35] shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <TrendingUp className="w-7 h-7 text-[#168477]" />
                <span className="font-heading text-2xl sm:text-3xl font-extrabold">
                  3,000+
                </span>
              </div>
              <p className="font-semibold text-sm text-slate-700">
                Retail Outlets by 2031
              </p>
              <p className="text-xs text-slate-500 mt-1">
                2027–2031 Pan-India Integrated Expansion Plan
              </p>
            </div>

            <div className="bg-white text-[#0B2545] rounded-md p-6 border-t-4 border-[#168477] shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <Fuel className="w-7 h-7 text-[#123B60]" />
                <span className="font-heading text-lg sm:text-xl font-extrabold">
                  BS-VI Fuels, CNG &amp; EV
                </span>
              </div>
              <p className="font-semibold text-sm text-slate-700">
                Multi-Fuel &amp; Charging Hubs
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Petrol (MS), Diesel (HSD), CNG &amp; EV Fast Charging
              </p>
            </div>

            <div className="bg-white text-[#0B2545] rounded-md p-6 border-t-4 border-[#123B60] shadow-lg">
              <div className="flex items-center gap-3 mb-2">
                <Utensils className="w-7 h-7 text-[#E5AC35]" />
                <span className="font-heading text-lg sm:text-xl font-extrabold">
                  Multi-Stream Income
                </span>
              </div>
              <p className="font-semibold text-sm text-slate-700">
                Non-Fuel Retail Ecosystem
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Mini Restaurant, Service Centre, Lubricants &amp; Store
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORPORATE INTRODUCTION & ABOUT BISWAN ENERGY */}
      <section className="py-16 bg-[#F4F7FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#168477]">
              Corporate Overview • {COMPANY_INFO.unitLine}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B2545]">
              An Emerging &amp; Future-Focused Energy Enterprise
            </h2>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              {ABOUT_CONTENT.overviewParagraph1}
            </p>
            <p className="text-slate-700 leading-relaxed text-sm sm:text-base">
              {ABOUT_CONTENT.overviewParagraph2}
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/about-us"
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#123B60] text-white font-semibold px-5 py-2.5 rounded-md text-sm transition-colors"
              >
                <span>Read MD&apos;s Message &amp; Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/vision-growth"
                className="inline-flex items-center gap-2 border border-[#0B2545] text-[#0B2545] hover:bg-white font-semibold px-5 py-2.5 rounded-md text-sm transition-colors"
              >
                <span>2027–2031 Growth Roadmap</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white p-3 rounded-md shadow-md border border-slate-200">
              <img
                src="/assets/home/powering-progress.jpg"
                alt="BISWAN ENERGY™ Powering Progress, Preserving Tomorrow"
                className="w-full h-auto rounded object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BISWAN ENERGY partnership options */}
      <section className="py-16 bg-[#FEF4EF] border-y border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">Partner with {COMPANY_INFO.brandName}</p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545] mt-2">Two ways to partner with BISWAN ENERGY</h2>
          <p className="text-slate-600 mt-3 mb-8 max-w-3xl">Choose the opportunity that fits your land, investment and level of involvement. Project scope and terms are confirmed after review and a site assessment.</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="bg-white border border-slate-200 border-t-4 border-t-[#E5AC35] rounded-md p-7 sm:p-9 shadow-xs">
              <span className="inline-block bg-[#FEF9EC] text-[#168477] text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-full">For dealers &amp; entrepreneurs</span>
              <h3 className="font-heading text-2xl font-extrabold text-[#0B2545] mt-5">BISWAN ENERGY Retail Outlet Dealership</h3>
              <p className="text-slate-700 leading-relaxed mt-4">Develop a BISWAN ENERGY branded retail outlet on a suitable site. Our team can guide applicants through the enquiry, site review, documentation and approval process, with operational support shaped by the agreed dealership model.</p>
              <ul className="space-y-3 mt-6 text-slate-700">{["Guidance through application and site assessment", "Integrated fuel and mobility outlet formats", "Dealership models and support discussed for each project"].map(x => <li key={x} className="flex gap-3"><span className="text-[#E5AC35]">●</span><strong>{x}</strong></li>)}</ul>
              <Link href="/apply-contact" className="mt-7 inline-flex items-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-6 py-3 rounded-md">Enquire about a dealership <ArrowRight className="w-4 h-4" /></Link>
            </article>
            <article className="bg-white border border-slate-200 border-t-4 border-t-[#168477] rounded-md p-7 sm:p-9 shadow-xs">
              <span className="inline-block bg-emerald-50 text-[#168477] text-xs font-bold uppercase tracking-wider px-3 py-2 rounded-full">For landowners &amp; investors</span>
              <h3 className="font-heading text-2xl font-extrabold text-[#0B2545] mt-5">Land &amp; Infrastructure Partnership</h3>
              <p className="text-slate-700 leading-relaxed mt-4">Have suitable land for an energy retail project? Share the location and site details with BISWAN ENERGY. We can assess its suitability and discuss a project structure, responsibilities and commercial terms based on feasibility and written agreement.</p>
              <ul className="space-y-3 mt-6 text-slate-700">{["Submit land or project details for an initial review", "Site feasibility and project scope assessed case by case", "Roles, investment and terms documented in a written proposal"].map(x => <li key={x} className="flex gap-3"><span className="text-[#168477]">●</span><strong>{x}</strong></li>)}</ul>
              <Link href="/apply-contact" className="mt-7 inline-flex items-center gap-2 bg-[#168477] hover:bg-[#126d62] text-white font-bold px-6 py-3 rounded-md">Discuss a land partnership <ArrowRight className="w-4 h-4" /></Link>
            </article>
          </div>
          <p className="mt-6 bg-white border-l-4 border-[#E5AC35] rounded-r-md p-5 text-sm text-slate-600"><strong className="text-[#0B2545]">About these opportunities.</strong> Information is for preliminary understanding only. Availability, approvals, investment, returns and responsibilities depend on site review, feasibility and a mutually signed agreement.</p>
        </div>
      </section>

      {/* BISWAN ENERGY dealership journey */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">The BISWAN ENERGY™ dealership journey</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545] mt-2">From application to inauguration — eight stages</h2>
            <p className="mt-3 text-slate-600 max-w-3xl">A step-by-step overview of how a proposed retail outlet may progress. Timelines, approvals and responsibilities depend on the site, applicable authorities and signed project terms.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Application", "Submit your KYC documents and preliminary site details to begin the BISWAN ENERGY dealership enquiry."],
              ["Survey & feasibility", "The proposed site, access, surroundings and potential demand are reviewed for feasibility."],
              ["Commercial review", "The site and proposed project scope are reviewed before any development commitment."],
              ["Letter of Intent", "If the proposal proceeds, the next steps are recorded in a written Letter of Intent."],
              ["Dealership agreement", "Commercial terms, responsibilities and scope are documented in an agreement signed by the parties."],
              ["Approvals & licences", "Required land documents, NOCs and statutory approvals are identified and coordinated as applicable."],
              ["Construction & fit-out", "Outlet civil works, equipment, safety systems and BISWAN ENERGY branding proceed as agreed."],
              ["Inspection & inauguration", "After required checks, clearances and readiness steps, the outlet can prepare for opening."],
            ].map(([title, description], index) => (
              <article key={title} className="relative min-h-56 border border-slate-200 rounded-md p-6 sm:p-7 shadow-xs">
                <span className="absolute top-0 left-0 w-10 h-1 border-t-4 border-l-4 border-[#E5AC35]" />
                <span className="text-xs font-extrabold tracking-widest text-[#168477]">STAGE {String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-heading text-xl font-extrabold text-[#0B2545] mt-3">{title}</h3>
                <span className="block w-12 h-1 bg-[#E5AC35] mt-4" />
                <p className="text-slate-600 leading-relaxed mt-4">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F4F7FA] rounded-md p-5 sm:px-6">
            <p className="text-sm text-slate-600">Each BISWAN ENERGY project is subject to site feasibility, applicable approvals and mutually agreed written terms.</p>
            <Link href="/apply-contact" className="inline-flex items-center justify-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-5 py-3 rounded-md shrink-0">Start an enquiry <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </section>

      {/* BISWAN ENERGY plant partnership journey */}
      <section className="py-16 sm:py-20 bg-[#FEF4EF] border-y border-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-9">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">BISWAN ENERGY™ infrastructure partnerships</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545] mt-2">How a project can progress — step by step</h2>
            <p className="mt-3 text-slate-600 max-w-3xl">An indicative path for evaluating and developing a proposed energy infrastructure project with BISWAN ENERGY™.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ["Enquiry", "Share your land details, location and initial project information with BISWAN ENERGY™."],
              ["Site assessment", "Review the land, access, utilities and other site conditions for project feasibility."],
              ["Written proposal", "If the project is feasible, proposed scope, investment and commercial terms are shared in writing for review."],
              ["Project structure", "The parties agree on the project structure, responsibilities and documentation before proceeding."],
              ["Approvals", "Identify and pursue applicable land, environmental, fire, factory and other statutory approvals."],
              ["Engineering & construction", "Plan and carry out civil works, equipment installation and utility connections as agreed."],
              ["Testing & commissioning", "Complete relevant inspections, safety checks and commissioning before operations."],
              ["Operations commence", "Begin commercial operations after required clearances and readiness conditions are met."],
            ].map(([title, description], index) => (
              <article key={title} className="bg-white border border-slate-200 rounded-md p-6 shadow-xs">
                <span className="text-xs font-extrabold tracking-widest text-[#168477]">STAGE {String(index + 1).padStart(2, "0")}</span>
                <h3 className="font-heading text-xl font-extrabold text-[#0B2545] mt-3">{title}</h3>
                <span className="block w-12 h-1 bg-[#E5AC35] mt-4" />
                <p className="text-slate-600 leading-relaxed mt-4">{description}</p>
              </article>
            ))}
          </div>
          <div className="mt-7 bg-white border-l-4 border-[#E5AC35] rounded-r-md p-5 sm:p-6 space-y-3 text-sm text-slate-600">
            <p><strong className="text-[#0B2545]">Offtake and operations:</strong> Any proposed fuel supply or offtake arrangement is subject to project feasibility and a separate written agreement.</p>
            <p><strong className="text-[#0B2545]">Commercial terms:</strong> Land requirements, project cost, ownership, responsibilities and any profit sharing are project-specific and confirmed only in a written proposal and signed agreements.</p>
          </div>
          <Link href="/apply-contact" className="mt-7 inline-flex items-center justify-center gap-2 border-2 border-[#168477] text-[#168477] hover:bg-[#168477] hover:text-white font-bold px-6 py-3 rounded-md transition-colors">Discuss an infrastructure project <ArrowRight className="w-4 h-4" /></Link>
        </div>
      </section>

      {/* BISWAN ENERGY mobile fuel bowser facility */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mb-9">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">BISWAN ENERGY™ dealer facility</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545] mt-2">Mobile fuel bowser for eligible retail outlet dealers</h2>
            <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">A mobile bowser may support authorised dealers in supplying bulk customers from an operating BISWAN ENERGY™ retail outlet, subject to applicable licences, safety rules, route permissions and operational approval. It is not a public delivery service.</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="bg-white border-2 border-[#E5AC35] rounded-md p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-extrabold text-[#0B2545]">Who may be eligible</h3>
              <ul className="mt-5 divide-y divide-slate-200">
                {[
                  "Existing BISWAN ENERGY™ retail outlet dealers, subject to approval",
                  "Outlet is commissioned and actively operating",
                  "Dealership is in good standing and required compliance is current",
                  "Request is reviewed through the authorised BISWAN ENERGY™ contact",
                ].map((item) => <li key={item} className="py-4 flex gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 shrink-0 text-[#168477] mt-0.5" /><span>{item}</span></li>)}
              </ul>
            </article>
            <article className="bg-[#F4F7FA] border border-slate-200 rounded-md p-6 sm:p-8">
              <h3 className="font-heading text-2xl font-extrabold text-[#0B2545]">Important conditions</h3>
              <ul className="mt-5 divide-y divide-slate-200">
                {[
                  "Not available to the general public or new applicants",
                  "Every trip must meet applicable licences, safety rules and record-keeping requirements",
                  "Service availability depends on district, route permissions and vehicle allocation",
                  "Use is subject to written approval and applicable operating procedures",
                ].map((item) => <li key={item} className="py-4 flex gap-3 text-slate-700"><CheckCircle2 className="w-5 h-5 shrink-0 text-[#168477] mt-0.5" /><span>{item}</span></li>)}
              </ul>
            </article>
          </div>
          <p className="mt-6 text-sm text-slate-500">Mobile bowser facility is subject to availability, regulatory permissions and BISWAN ENERGY™ approval. Contact your authorised relationship representative for current details.</p>
        </div>
      </section>

      {/* 3. ENERGY & MOBILITY SOLUTIONS */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
                Modern Retail Outlet Network
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
                Integrated Fuels &amp; Mobility Solutions
              </h2>
            </div>
            <Link
              href="/fuels-mobility"
              className="text-sm font-semibold text-[#123B60] hover:text-[#168477] inline-flex items-center gap-1"
            >
              <span>Explore All Offerings</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FUELS_MOBILITY_DATA.coreOfferings.map((item) => (
              <div
                key={item.id}
                className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="h-44 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#168477]">
                    {item.subtitle}
                  </p>
                  <h3 className="font-heading font-bold text-lg text-[#0B2545] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RETAIL OUTLET MODELS & PROJECT COSTS */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
              Scalable Station Formats
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
              Our Four Retail Outlet Models
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Designed for National Highways, State Highways, Urban Hubs &amp;
              Rural Markets with transparent capital allocation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {RETAIL_NETWORK_MODELS.map((model) => (
              <div
                key={model.id}
                className="bg-white border border-slate-200 rounded-md overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="bg-[#0B2545] text-white px-4 py-3 flex items-center justify-between">
                  <span className="font-heading font-bold text-sm">
                    MODEL {model.number}
                  </span>
                  <span className="text-xs font-bold bg-[#E5AC35] text-[#0B2545] px-2 py-0.5 rounded">
                    {model.projectCost}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-[#0B2545]">
                      {model.name}
                    </h3>
                    <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                      <p>
                        <strong className="text-[#0B2545]">Plot Size:</strong>{" "}
                        {model.dimensions}
                      </p>
                      <p>
                        <strong className="text-[#0B2545]">Area:</strong>{" "}
                        {model.area}
                      </p>
                      <p>
                        <strong className="text-[#0B2545]">
                          Total Security:
                        </strong>{" "}
                        {model.totalSecurity}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/retail-network"
                    className="text-xs font-bold text-[#168477] hover:text-[#0B2545] inline-flex items-center gap-1"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 3,000 RETAIL OUTLET EXPANSION + VIDEO WALKTHROUGH */}
      <section className="py-16 bg-[#0B2545] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#E5AC35]">
              Pan-India Expansion (2027–2031)
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold">
              Targeting 3,000 Integrated Retail Outlets Across India
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {VISION_GROWTH_DATA.vision}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-white/10 border border-white/15 rounded-md p-4">
                <p className="text-2xl font-heading font-extrabold text-[#E5AC35]">
                  2,740 ROs
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Phase 1 (2027–2028) across 11 Priority Regions
                </p>
              </div>
              <div className="bg-white/10 border border-white/15 rounded-md p-4">
                <p className="text-2xl font-heading font-extrabold text-[#168477]">
                  70%–80%
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Bank / NBFC Project Financing Support
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/vision-growth"
                className="inline-flex items-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-5 py-3 rounded-md text-sm transition-colors"
              >
                <span>Explore 2027–2031 Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-[#123B60] p-3 rounded-md border border-white/15 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#E5AC35] mb-2 px-1">
                <PlayCircle className="w-4 h-4" />
                <span>
                  BISWAN ENERGY™ Integrated Station Model Walkthrough (Solar
                  Canopy, CNG, EV &amp; Retail)
                </span>
              </div>
              <video
                controls
                poster="/assets/home/scale-model-overview.jpg"
                className="w-full rounded bg-black aspect-video"
                preload="metadata"
              >
                <source
                  src="/assets/videos/station-model-tour.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY PARTNER WITH US + ROI PREVIEW */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
                  Why Partner With Us
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
                  Eight Pillars of Dealership Excellence
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PARTNER_ROI_DATA.eightPillars.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="border border-slate-200 rounded-md p-4 bg-[#F4F7FA]"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-extrabold text-[#168477]">
                        {pillar.num}
                      </span>
                      <h3 className="font-heading font-bold text-sm text-[#0B2545]">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B2545] text-white rounded-md p-6 sm:p-8 shadow-lg border-t-4 border-[#E5AC35]">
              <div className="flex items-center gap-2 text-[#E5AC35] text-xs font-bold uppercase tracking-wider">
                <Calculator className="w-4 h-4" />
                <span>Indicative ROI Model Preview</span>
              </div>
              <h3 className="font-heading text-xl sm:text-2xl font-extrabold mt-2">
                Projected Dealer Earnings
              </h3>
              <p className="text-xs text-slate-300 mt-1">
                Based on company-approved benchmark sales projections (MS, HSD,
                CNG &amp; Non-Fuel).
              </p>

              <div className="mt-6 space-y-4">
                <div className="bg-white/10 rounded p-4 border border-white/15">
                  <p className="text-xs text-slate-300">Normal CNG Model</p>
                  <p className="font-heading text-2xl font-extrabold text-[#E5AC35]">
                    {PARTNER_ROI_DATA.netIncomeSummary.normalHeadline}
                  </p>
                  <p className="text-xs text-slate-300">
                    {PARTNER_ROI_DATA.netIncomeSummary.normalSub}
                  </p>
                </div>

                <div className="bg-white/10 rounded p-4 border border-white/15">
                  <p className="text-xs text-slate-300">CNG First Model</p>
                  <p className="font-heading text-2xl font-extrabold text-[#168477]">
                    {PARTNER_ROI_DATA.netIncomeSummary.cngFirstHeadline}
                  </p>
                  <p className="text-xs text-slate-300">
                    {PARTNER_ROI_DATA.netIncomeSummary.cngFirstSub}
                  </p>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 mt-4 leading-relaxed">
                {PARTNER_ROI_DATA.roiDisclaimer}
              </p>

              <Link
                href="/partner-with-us#roi-calculator"
                className="mt-5 w-full inline-flex items-center justify-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold py-3 rounded-md text-sm transition-colors"
              >
                <span>Open Live ROI Calculator</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. 8-STEP ONBOARDING ROADMAP PREVIEW */}
      <section className="py-16 bg-[#F4F7FA] border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
                Transparent Process
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
                8-Step Dealership Onboarding Roadmap
              </h2>
            </div>
            <Link
              href="/execution-compliance"
              className="text-sm font-semibold text-[#123B60] hover:text-[#168477] inline-flex items-center gap-1"
            >
              <span>View 11 NOCs &amp; Compliance</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXECUTION_COMPLIANCE_DATA.eightStepOnboarding.map((s) => (
              <div
                key={s.step}
                className="bg-white border border-slate-200 rounded-md p-5 shadow-xs"
              >
                <span className="inline-block text-xs font-extrabold px-2.5 py-1 rounded bg-[#0B2545] text-[#E5AC35]">
                  STEP {s.step}
                </span>
                <h3 className="font-heading font-bold text-base text-[#0B2545] mt-3">
                  {s.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
              Common Questions
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545] mt-1">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion items={HOMEPAGE_FAQS} />
        </div>
      </section>

      {/* 9. FINAL DEALERSHIP APPLICATION CTA */}
      <section className="py-14 bg-gradient-to-r from-[#0B2545] to-[#123B60] text-white border-t-4 border-[#E5AC35]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold">
              Ready to Partner with BISWAN ENERGY™?
            </h2>
            <p className="text-slate-200 text-sm sm:text-base mt-2 max-w-2xl">
              Submit your Retail Outlet (RO) Dealership Expression of Interest
              online and receive an instant Application Reference Number.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/apply-contact"
              className="bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-6 py-3.5 rounded-md text-sm sm:text-base transition-colors inline-flex items-center gap-2"
            >
              <span>Apply for Dealership</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/eligibility-policy"
              className="border border-white/40 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-md text-sm sm:text-base transition-colors"
            >
              Check Eligibility
            </Link>
          </div>
        </div>
      </section>

      {/* BISWAN ENERGY final enquiry section, immediately above the footer */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">BISWAN ENERGY™ enquiry</p>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold leading-tight text-[#0B2545] mt-3">Tell us what you have. We will help you understand the next step.</h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mt-5">Share your land, site or dealership enquiry with BISWAN ENERGY™. Our team can review the information and follow up about potential next steps.</p>
          </div>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              ["Your details", "Add your name and preferred contact number."],
              ["Type of enquiry", "Choose dealership, land or infrastructure partnership."],
              ["Location and site", "Include district, state and any useful site details."],
            ].map(([title, description], index) => (
              <article key={title} className="border border-slate-200 rounded-md p-5 sm:p-6">
                <span className="text-xs font-extrabold tracking-widest text-[#168477]">0{index + 1}</span>
                <h3 className="font-heading font-bold text-lg text-[#0B2545] mt-2">{title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{description}</p>
              </article>
            ))}
          </div>
          <Link href="/apply-contact" className="mt-7 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-7 py-4 rounded-md transition-colors">
            Send an enquiry to BISWAN ENERGY <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
