import React from "react";
import Link from "next/link";
import { Phone, Mail, Globe, MapPin } from "lucide-react";
import { COMPANY_INFO, NAV_PAGES } from "@/data/biswanData";

export default function Footer() {
  const corporateLinks = NAV_PAGES.filter((p) => p.group === "corporate");
  const dealershipLinks = NAV_PAGES.filter((p) => p.group === "dealership");

  return (
    <footer className="bg-[#0B2545] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Introduction */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo/biswan-emblem.png"
                alt="BISWAN ENERGY™"
                className="w-11 h-11 rounded-full bg-white p-0.5 shrink-0"
              />
              <div>
                <h2 className="font-heading font-extrabold text-xl tracking-tight text-white">
                  BISWAN ENERGY<sup className="text-[#168477] text-xs">TM</sup>
                </h2>
                <p className="text-sm italic font-semibold text-[#E5AC35]">
                  {COMPANY_INFO.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              <strong className="text-white">{COMPANY_INFO.unitLine}.</strong>{" "}
              {COMPANY_INFO.footerIntro}
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs text-slate-400">
              <Link href="/careers" className="hover:text-[#E5AC35] transition-colors">
                Careers
              </Link>
              <span>•</span>
              <Link href="/privacy-policy" className="hover:text-[#E5AC35] transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/terms-and-conditions" className="hover:text-[#E5AC35] transition-colors">
                Terms
              </Link>
              <span>•</span>
              <Link href="/disclaimer" className="hover:text-[#E5AC35] transition-colors">
                Disclaimer
              </Link>
              <span>•</span>
              <Link href="/admin" className="hover:text-[#E5AC35] transition-colors">
                Admin Portal
              </Link>
            </div>
          </div>

          {/* Column 2: Corporate & Network */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              CORPORATE &amp; NETWORK
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {corporateLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#E5AC35] transition-colors inline-block"
                  >
                    {item.num}. {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Dealership & Compliance */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              DEALERSHIP &amp; COMPLIANCE
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {dealershipLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-[#E5AC35] transition-colors inline-block"
                  >
                    {item.num}. {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Corporate Offices */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              CORPORATE OFFICES
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <p className="leading-relaxed">
                <span className="text-[#E5AC35] font-semibold">
                  Regd. Office:{" "}
                </span>
                {COMPANY_INFO.registeredOffice.address}
              </p>
              <p className="leading-relaxed">
                <span className="text-[#168477] font-semibold">
                  Corp. Office:{" "}
                </span>
                {COMPANY_INFO.corporateOffice.address}
              </p>
              <div className="pt-1 space-y-2">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="flex items-center gap-2 hover:text-[#E5AC35] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#E5AC35] shrink-0" />
                  <span>
                    <strong className="text-white">Phone:</strong>{" "}
                    {COMPANY_INFO.phone}
                  </span>
                </a>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="flex items-center gap-2 hover:text-[#E5AC35] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E5AC35] shrink-0" />
                  <span>
                    <strong className="text-white">Email:</strong>{" "}
                    {COMPANY_INFO.email}
                  </span>
                </a>
                <a
                  href={COMPANY_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-[#E5AC35] transition-colors"
                >
                  <Globe className="w-4 h-4 text-[#168477] shrink-0" />
                  <span>
                    <strong className="text-white">Web:</strong>{" "}
                    {COMPANY_INFO.websiteDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-10 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{COMPANY_INFO.copyright}</p>
          <p>{COMPANY_INFO.footerTagline}</p>
        </div>
      </div>
    </footer>
  );
}
