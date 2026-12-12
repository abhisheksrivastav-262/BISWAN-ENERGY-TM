"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { CAREERS_POSITIONS } from "@/data/biswanData";

export default function CareersForm({
  selectedRole = "",
}: {
  selectedRole?: string;
}) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [appliedRole, setAppliedRole] = useState(
    selectedRole || CAREERS_POSITIONS[0].title
  );
  const [preferredLocation, setPreferredLocation] = useState("Uttar Pradesh");
  const [totalExperience, setTotalExperience] = useState("3–5 Years");
  const [resume, setResume] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [doneId, setDoneId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("fullName", fullName);
      fd.append("phone", phone);
      fd.append("email", email);
      fd.append("appliedRole", appliedRole);
      fd.append("preferredLocation", preferredLocation);
      fd.append("totalExperience", totalExperience);
      if (resume) fd.append("resume", resume);

      const res = await fetch("/api/careers", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok) setDoneId(data.id);
    } finally {
      setSubmitting(false);
    }
  };

  if (doneId) {
    return (
      <div className="bg-emerald-50 border border-emerald-300 rounded-md p-6 flex items-start gap-3">
        <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
        <div>
          <h4 className="font-heading font-bold text-lg text-emerald-950">
            Job Application Submitted
          </h4>
          <p className="text-sm text-emerald-900 mt-1">
            Reference ID: <strong>{doneId}</strong>. Our HR team will review
            your profile for <strong>{appliedRole}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 shadow-xs space-y-5"
    >
      <h3 className="font-heading font-bold text-lg text-[#0B2545]">
        SUBMIT YOUR APPLICATION ONLINE
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Full Name *
          </label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Phone Number *
          </label>
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Applied Role *
          </label>
          <select
            value={appliedRole}
            onChange={(e) => setAppliedRole(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          >
            {CAREERS_POSITIONS.map((p) => (
              <option key={p.title} value={p.title}>
                {p.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Preferred State / Location
          </label>
          <select
            value={preferredLocation}
            onChange={(e) => setPreferredLocation(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          >
            <option>Uttar Pradesh</option>
            <option>Uttarakhand</option>
            <option>Nagaland</option>
            <option>New Delhi</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Total Experience
          </label>
          <select
            value={totalExperience}
            onChange={(e) => setTotalExperience(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          >
            <option>0–2 Years</option>
            <option>2–5 Years</option>
            <option>5–8 Years</option>
            <option>8+ Years</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#0B2545] mb-1">
          Resume / CV (PDF or DOCX)
        </label>
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setResume(e.target.files?.[0] || null)}
          className="text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-[#0B2545] file:text-white file:font-semibold"
        />
      </div>

      <label className="flex items-center gap-2 text-xs text-slate-700">
        <input type="checkbox" required defaultChecked className="accent-[#168477]" />
        <span>I hereby declare that the information provided is true and accurate.</span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="bg-[#E5AC35] hover:bg-[#d49b26] text-[#0B2545] font-bold px-6 py-3 rounded-md text-sm inline-flex items-center gap-2"
      >
        <span>{submitting ? "Submitting..." : "Submit Application"}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </form>
  );
}
