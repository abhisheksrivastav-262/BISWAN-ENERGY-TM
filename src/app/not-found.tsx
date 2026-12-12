import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-[#F4F7FA] py-24 px-4 text-center">
      <div className="max-w-lg mx-auto bg-white border border-slate-200 rounded-md p-10 shadow-sm space-y-4">
        <p className="text-xs font-bold uppercase tracking-widest text-[#168477]">
          Error 404
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0B2545]">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-600">
          The page you are looking for does not exist or has been moved on the
          BISWAN ENERGY™ portal.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#123B60] text-white font-bold px-6 py-3 rounded-md text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </div>
    </div>
  );
}
