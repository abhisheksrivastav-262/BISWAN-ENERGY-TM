import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  badge?: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
}

export default function PageHero({
  badge,
  title,
  subtitle,
  breadcrumb,
}: PageHeroProps) {
  return (
    <section className="bg-gradient-to-r from-[#0B2545] via-[#123B60] to-[#0B2545] text-white border-b-4 border-[#E5AC35]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 mb-4"
        >
          <Link href="/" className="hover:text-[#E5AC35] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-[#E5AC35] font-medium">{breadcrumb}</span>
        </nav>

        {badge && (
          <p className="text-xs font-bold uppercase tracking-widest text-[#E5AC35] mb-2">
            {badge}
          </p>
        )}

        <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white max-w-4xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
