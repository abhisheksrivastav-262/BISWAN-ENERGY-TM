"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, ClipboardCheck, ArrowRight } from "lucide-react";
import { ELIGIBILITY_POLICY_DATA } from "@/data/biswanData";

export default function EligibilityInteractive() {
  const [age, setAge] = useState<string>("32");
  const [education, setEducation] = useState<string>("graduate");
  const [landStatus, setLandStatus] = useState<string>("owned");
  const [checkedResult, setCheckedResult] = useState<{
    eligible: boolean;
    reasons: string[];
  } | null>(null);

  const allDocs = [
    ...ELIGIBILITY_POLICY_DATA.personalDocuments,
    ...ELIGIBILITY_POLICY_DATA.landDocuments,
  ];
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAge = Number(age);
    const reasons: string[] = [];

    if (Number.isNaN(numericAge) || numericAge < 21 || numericAge > 60) {
      reasons.push("Applicant age must be between 21 and 60 years.");
    }
    if (education === "below_10th") {
      reasons.push("Minimum 10th Standard / Matriculation pass is required.");
    }
    if (landStatus === "none") {
      reasons.push(
        "Owned land, family-owned land with NOC, or a minimum 30-year registered lease is required."
      );
    }

    setCheckedResult({
      eligible: reasons.length === 0,
      reasons,
    });
  };

  const toggleDoc = (doc: string) => {
    setCheckedDocs((prev) => ({ ...prev, [doc]: !prev[doc] }));
  };

  const completedCount = Object.values(checkedDocs).filter(Boolean).length;

  return (
    <div className="space-y-12">
      {/* Interactive Preliminary Eligibility Checker */}
      <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
        <div className="bg-[#0B2545] text-white px-6 py-4 border-b-4 border-[#E5AC35]">
          <h3 className="font-heading font-bold text-lg sm:text-xl">
            Preliminary Dealership Eligibility Checker
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Enter your age, education, and land status for an indicative
            preliminary check.
          </p>
        </div>

        <form
          onSubmit={handleCheck}
          className="p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label
              htmlFor="elig-age"
              className="block text-xs font-bold text-[#0B2545] mb-1.5"
            >
              Applicant Age (Years)
            </label>
            <input
              id="elig-age"
              type="number"
              min={18}
              max={80}
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="elig-edu"
              className="block text-xs font-bold text-[#0B2545] mb-1.5"
            >
              Educational Qualification
            </label>
            <select
              id="elig-edu"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
            >
              <option value="below_10th">Below 10th Standard</option>
              <option value="10th">10th Pass / Matriculation</option>
              <option value="12th">12th Pass / Diploma</option>
              <option value="graduate">Graduate / Post-Graduate</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="elig-land"
              className="block text-xs font-bold text-[#0B2545] mb-1.5"
            >
              Land Status
            </label>
            <select
              id="elig-land"
              value={landStatus}
              onChange={(e) => setLandStatus(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
            >
              <option value="owned">Own Land</option>
              <option value="lease_30">Long-Term Lease (30+ Years)</option>
              <option value="family">Family-Owned with NOC</option>
              <option value="none">No Land / Not Arranged</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-[#168477] hover:bg-[#126d62] text-white font-bold py-2.5 px-5 rounded text-sm transition-colors"
          >
            Check Eligibility
          </button>
        </form>

        {checkedResult && (
          <div className="px-6 pb-6">
            <div
              className={`rounded-md p-4 border ${
                checkedResult.eligible
                  ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                  : "bg-amber-50 border-amber-300 text-amber-950"
              }`}
            >
              <div className="flex items-start gap-3">
                {checkedResult.eligible ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1.5 text-sm">
                  <p className="font-bold">
                    {checkedResult.eligible
                      ? "Preliminary Check Passed: You appear to meet the basic age, education, and land tenure criteria."
                      : "Preliminary Check Attention Required:"}
                  </p>
                  {checkedResult.reasons.length > 0 && (
                    <ul className="list-disc pl-5 text-xs space-y-1">
                      {checkedResult.reasons.map((r) => (
                        <li key={r}>{r}</li>
                      ))}
                    </ul>
                  )}
                  <p className="text-xs opacity-80 pt-1">
                    Disclaimer: This preliminary checker is indicative only and
                    does not constitute a legally binding approval. Final
                    selection is strictly subject to document verification, site
                    survey, and company approval.
                  </p>
                  {checkedResult.eligible && (
                    <Link
                      href="/apply-contact"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] underline pt-1"
                    >
                      <span>Proceed to Dealership Application</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Interactive Document Readiness Checklist */}
      <div className="bg-white border border-slate-200 rounded-md p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-[#168477]" />
            <h3 className="font-heading font-bold text-lg text-[#0B2545]">
              Interactive Document Readiness Checklist
            </h3>
          </div>
          <span className="text-xs font-bold bg-[#F4F7FA] border border-slate-200 px-3 py-1 rounded text-[#0B2545]">
            {completedCount} / {allDocs.length} Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {allDocs.map((doc) => (
            <label
              key={doc}
              className="flex items-start gap-3 p-3 rounded border border-slate-200 hover:bg-[#F4F7FA] cursor-pointer text-sm"
            >
              <input
                type="checkbox"
                checked={!!checkedDocs[doc]}
                onChange={() => toggleDoc(doc)}
                className="mt-0.5 accent-[#168477] w-4 h-4 shrink-0"
              />
              <span
                className={
                  checkedDocs[doc]
                    ? "line-through text-slate-400"
                    : "text-slate-700"
                }
              >
                {doc}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
