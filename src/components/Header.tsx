"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Calculator,
  FileText,
} from "lucide-react";
import { COMPANY_INFO, NAV_PAGES } from "@/data/biswanData";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [partnerDropdown, setPartnerDropdown] = useState(false);

  const row1 = NAV_PAGES.slice(0, 5);
  const row2 = NAV_PAGES.slice(5, 10);

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-[#0B2545] text-white text-xs sm:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href={COMPANY_INFO.phoneHref}
              className="flex items-center gap-1.5 hover:text-[#E5AC35] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#E5AC35]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-[#E5AC35] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#E5AC35]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/careers"
              className="hidden md:inline-block text-slate-300 hover:text-white transition-colors"
            >
              Careers
            </Link>
            <Link
              href="/apply-contact"
              className="bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-semibold px-3.5 py-1 rounded text-xs sm:text-sm transition-colors"
            >
              Apply for Dealership
            </Link>
          </div>
        </div>
      </div>

      {/* Main Brand + Primary Navigation */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/assets/logo/biswan-emblem.png"
              alt="BISWAN ENERGY™ Official Emblem"
              width={48}
              height={48}
              className="w-11 h-11 sm:w-12 sm:h-12 max-w-[48px] max-h-[48px] rounded-full object-cover border border-slate-200 shadow-xs shrink-0"
            />
            <div className="leading-tight">
              <div className="flex items-baseline gap-0.5">
                <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-[#0B2545]">
                  BISWAN ENERGY
                </span>
                <span className="text-[11px] font-bold text-[#168477]">TM</span>
              </div>
              <p className="text-xs italic font-semibold text-[#168477]">
                {COMPANY_INFO.tagline}
              </p>
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">
                {COMPANY_INFO.unitLine}
              </p>
            </div>
          </Link>

          {/* Desktop Top Row Nav */}
          <nav
            aria-label="Corporate Navigation"
            className="hidden lg:flex items-center gap-3 xl:gap-5"
          >
            {row1.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-xs xl:text-sm font-medium pb-1 border-b-2 transition-colors ${
                    active
                      ? "text-[#0B2545] border-[#0B2545] font-semibold"
                      : "text-slate-700 border-transparent hover:text-[#123B60] hover:border-slate-300"
                  }`}
                >
                  {item.shortTitle}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 rounded-md border border-slate-200 text-[#0B2545] hover:bg-slate-50"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Desktop Secondary Nav Strip (Dealership & Compliance) */}
        <div className="hidden lg:block bg-[#F4F7FA] border-t border-slate-200 border-b-2 border-b-[#E5AC35]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
            <nav
              aria-label="Dealership Navigation"
              className="flex items-center gap-3 xl:gap-6"
            >
              {row2.map((item) => {
                const active = pathname === item.href;
                if (item.href === "/partner-with-us") {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={() => setPartnerDropdown(true)}
                      onMouseLeave={() => setPartnerDropdown(false)}
                    >
                      <Link
                        href={item.href}
                        className={`flex items-center gap-1 text-xs xl:text-sm font-medium transition-colors ${
                          active
                            ? "text-[#0B2545] font-semibold"
                            : "text-slate-700 hover:text-[#123B60]"
                        }`}
                      >
                        <span>{item.shortTitle}</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </Link>
                      {partnerDropdown && (
                        <div className="absolute left-0 top-full pt-2 w-64 z-50">
                          <div className="bg-white rounded-md shadow-lg border border-slate-200 py-2">
                            <Link
                              href="/partner-with-us"
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-[#F4F7FA] hover:text-[#0B2545]"
                            >
                              <FileText className="w-4 h-4 text-[#168477]" />
                              <span>Partnership & 8 Pillars</span>
                            </Link>
                            <Link
                              href="/partner-with-us#roi-calculator"
                              className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-[#F4F7FA] hover:text-[#0B2545]"
                            >
                              <Calculator className="w-4 h-4 text-[#E5AC35]" />
                              <span>Live Dealer ROI Calculator</span>
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-xs xl:text-sm font-medium transition-colors ${
                      active
                        ? "text-[#0B2545] font-semibold underline decoration-[#168477] decoration-2 underline-offset-4"
                        : "text-slate-700 hover:text-[#123B60]"
                    }`}
                  >
                    {item.shortTitle}
                  </Link>
                );
              })}
            </nav>

            <Link
              href="/partner-with-us#roi-calculator"
              className="text-xs font-semibold text-[#168477] hover:text-[#0B2545] flex items-center gap-1 transition-colors"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>ROI Calculator</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Slide-Out Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative ml-auto w-full max-w-sm bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-4 border-b border-slate-200 flex items-center justify-between bg-[#0B2545] text-white">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/logo/biswan-emblem.png"
                  alt="BISWAN ENERGY™"
                  className="w-9 h-9 rounded-full bg-white p-0.5"
                />
                <div>
                  <div className="font-heading font-bold text-base">
                    BISWAN ENERGY™
                  </div>
                  <div className="text-[11px] text-[#E5AC35] italic">
                    {COMPANY_INFO.tagline}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 rounded-md text-slate-300 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-4 flex-1 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#168477] mb-2">
                  Corporate & Network
                </p>
                <div className="space-y-1">
                  {row1.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium ${
                        pathname === item.href
                          ? "bg-[#0B2545] text-white"
                          : "text-slate-700 hover:bg-[#F4F7FA]"
                      }`}
                    >
                      <span>
                        {item.num}. {item.shortTitle}
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-60" />
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#168477] mb-2">
                  Dealership & Compliance
                </p>
                <div className="space-y-1">
                  {row2.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium ${
                        pathname === item.href
                          ? "bg-[#0B2545] text-white"
                          : "text-slate-700 hover:bg-[#F4F7FA]"
                      }`}
                    >
                      <span>
                        {item.num}. {item.shortTitle}
                      </span>
                      <ArrowRight className="w-4 h-4 opacity-60" />
                    </Link>
                  ))}
                  <Link
                    href="/careers"
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium ${
                      pathname === "/careers"
                        ? "bg-[#0B2545] text-white"
                        : "text-slate-700 hover:bg-[#F4F7FA]"
                    }`}
                  >
                    <span>Careers at Biswan Energy</span>
                    <ArrowRight className="w-4 h-4 opacity-60" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-200 bg-[#F4F7FA] space-y-3">
              <Link
                href="/apply-contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold py-3 rounded-md text-sm transition-colors"
              >
                Apply for Dealership
              </Link>
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center justify-center gap-2 w-full border border-[#0B2545] text-[#0B2545] font-semibold py-2.5 rounded-md text-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
