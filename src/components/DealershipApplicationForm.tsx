"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, Upload, ArrowRight, Loader2 } from "lucide-react";
import {
  ELIGIBILITY_POLICY_DATA,
  RETAIL_NETWORK_MODELS,
  VISION_GROWTH_DATA,
} from "@/data/biswanData";

const INDIAN_STATES = [
  ...VISION_GROWTH_DATA.priorityStates.map((s) => s.name),
  "Andhra Pradesh",
  "Assam",
  "Delhi NCR",
  "Goa",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Karnataka",
  "Kerala",
  "Odisha",
  "Tamil Nadu",
  "Telangana",
  "West Bengal",
];

export default function DealershipApplicationForm({
  initialModel = "",
  initialState = "",
}: {
  initialModel?: string;
  initialState?: string;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    refNumber: string;
    createdAt: string;
    emailNotificationStatus: string;
  } | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    fatherName: "",
    dob: "",
    mobile: "",
    whatsapp: "",
    email: "",
    residentialAddress: "",
    city: "",
    state: initialState,
    pinCode: "",
    education: "Graduate / Post-Graduate",
    occupation: "",
    businessExperience: "",
    businessEntityType: ELIGIBILITY_POLICY_DATA.entityTypes[0],
    landOwnershipType: "Own Land",
    siteLocation: "",
    siteState: initialState,
    district: "",
    plotDimensions: "",
    landArea: "",
    roadCategory: "National Highway (NH)",
    preferredModel: initialModel || RETAIL_NETWORK_MODELS[0].name,
    investmentCapacity: "₹2 Cr – ₹3 Cr",
    financingRequirement: "70%–80% Bank / NBFC Loan Support Needed",
    preferredContactTime: "10:00 AM – 2:00 PM",
    message: "",
    consent: true,
  });

  const [files, setFiles] = useState<Record<string, File | null>>({
    identityProof: null,
    addressProof: null,
    educationCertificate: null,
    landDocument: null,
    otherDocument: null,
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      setForm((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFile = (key: string, file: File | null) => {
    setFiles((prev) => ({ ...prev, [key]: file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        fd.append(k, String(v));
      });
      Object.entries(files).forEach(([k, file]) => {
        if (file) fd.append(k, file);
      });

      const res = await fetch("/api/applications", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submission failed. Please verify your inputs.");
      } else {
        setConfirmation(data);
      }
    } catch {
      setError("Network error while submitting application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="bg-white border-2 border-[#168477] rounded-md p-8 shadow-md space-y-5">
        <div className="flex items-center gap-3 text-[#168477]">
          <CheckCircle2 className="w-8 h-8 shrink-0" />
          <div>
            <p className="text-xs font-bold uppercase tracking-wider">
              Application Recorded Successfully
            </p>
            <h3 className="font-heading text-2xl font-extrabold text-[#0B2545]">
              Dealership Application Confirmation
            </h3>
          </div>
        </div>

        <div className="bg-[#F4F7FA] border border-slate-200 rounded-md p-5 space-y-2">
          <p className="text-xs text-slate-500 uppercase font-bold">
            Unique Application Reference Number
          </p>
          <p className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0B2545]">
            {confirmation.refNumber}
          </p>
          <p className="text-xs text-slate-600">
            Submitted on:{" "}
            {new Date(confirmation.createdAt).toLocaleString("en-IN")}
          </p>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          Thank you, <strong>{form.fullName}</strong>. Your Retail Outlet (RO)
          Dealership Application for{" "}
          <strong>{form.preferredModel}</strong> has been saved securely. Our
          Business Expansion Team will evaluate your proposal and contact you
          within <strong>7–10 working days</strong>.
        </p>

        {confirmation.emailNotificationStatus === "smtp_not_configured" && (
          <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-3">
            Note: Your application is saved in our portal database. Automated
            email dispatch requires SMTP environment configuration on the
            server; please save your Reference Number{" "}
            <strong>{confirmation.refNumber}</strong> for tracking.
          </p>
        )}

        <button
          type="button"
          onClick={() => {
            setConfirmation(null);
          }}
          className="bg-[#0B2545] text-white font-bold px-5 py-2.5 rounded text-sm"
        >
          Submit Another Application
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden"
    >
      <div className="bg-[#0B2545] text-white px-6 py-4 border-b-4 border-[#E5AC35]">
        <h2 className="font-heading font-bold text-lg sm:text-xl">
          ONLINE DEALERSHIP APPLICATION &amp; EXPRESSION OF INTEREST (EOI)
        </h2>
        <p className="text-xs text-slate-300 mt-0.5">
          Application Fee Norm: ₹11,000 + 18% GST (₹12,980) — processed after
          initial screening.
        </p>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {error && (
          <div className="bg-red-50 border border-red-300 text-red-900 rounded-md p-4 flex items-start gap-2.5 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Section 1: Applicant Details */}
        <div className="space-y-4">
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#168477] border-b border-slate-200 pb-2">
            1. Applicant Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Full Name of Applicant *
              </label>
              <input
                name="fullName"
                required
                value={form.fullName}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
                placeholder="Enter full legal name"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Father&apos;s / Spouse&apos;s Name *
              </label>
              <input
                name="fatherName"
                required
                value={form.fatherName}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Date of Birth *
              </label>
              <input
                name="dob"
                type="date"
                required
                value={form.dob}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Mobile Number *
              </label>
              <input
                name="mobile"
                type="tel"
                required
                value={form.mobile}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                WhatsApp Number
              </label>
              <input
                name="whatsapp"
                type="tel"
                value={form.whatsapp}
                onChange={handleChange}
                placeholder="Same as mobile if blank"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Email Address *
              </label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Residential Address *
              </label>
              <input
                name="residentialAddress"
                required
                value={form.residentialAddress}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                City *
              </label>
              <input
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                State *
              </label>
              <select
                name="state"
                required
                value={form.state}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option value="">Select State</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                PIN Code *
              </label>
              <input
                name="pinCode"
                required
                maxLength={6}
                value={form.pinCode}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Professional Details */}
        <div className="space-y-4">
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#168477] border-b border-slate-200 pb-2">
            2. Professional &amp; Entity Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Educational Qualification *
              </label>
              <select
                name="education"
                value={form.education}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option>10th Pass / Matriculation</option>
                <option>12th Pass / Diploma</option>
                <option>Graduate / Post-Graduate</option>
                <option>Professional Degree</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Current Occupation *
              </label>
              <input
                name="occupation"
                required
                value={form.occupation}
                onChange={handleChange}
                placeholder="e.g. Business / Agriculture"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Business Experience (Years)
              </label>
              <input
                name="businessExperience"
                value={form.businessExperience}
                onChange={handleChange}
                placeholder="e.g. 5 Years"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Business Entity Type *
              </label>
              <select
                name="businessEntityType"
                value={form.businessEntityType}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                {ELIGIBILITY_POLICY_DATA.entityTypes.map((et) => (
                  <option key={et} value={et}>
                    {et}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Land & Site Details */}
        <div className="space-y-4">
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#168477] border-b border-slate-200 pb-2">
            3. Proposed Land &amp; Site Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Land Ownership Type *
              </label>
              <select
                name="landOwnershipType"
                value={form.landOwnershipType}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option>Own Land</option>
                <option>Long-Term Registered Lease (30+ Years)</option>
                <option>Family-Owned with NOC</option>
                <option>Searching / Proposed</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Site State *
              </label>
              <select
                name="siteState"
                required
                value={form.siteState}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option value="">Select Site State</option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Site District *
              </label>
              <input
                name="district"
                required
                value={form.district}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Proposed Site Location / Address *
              </label>
              <input
                name="siteLocation"
                required
                value={form.siteLocation}
                onChange={handleChange}
                placeholder="Highway/Road name, Village/Town, Landmark"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Road / Highway Category *
              </label>
              <select
                name="roadCategory"
                value={form.roadCategory}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option>National Highway (NH)</option>
                <option>State Highway (SH)</option>
                <option>Major District Road (MDR)</option>
                <option>City / Urban Road</option>
                <option>Rural Road</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Plot Dimensions (Frontage × Depth) *
              </label>
              <input
                name="plotDimensions"
                required
                value={form.plotDimensions}
                onChange={handleChange}
                placeholder="e.g. 60m × 70m"
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Total Land Area (Sq. Ft. / Sq. M.)
              </label>
              <input
                name="landArea"
                value={form.landArea}
                onChange={handleChange}
                placeholder="e.g. 45,200 sq. ft."
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Investment Details */}
        <div className="space-y-4">
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#168477] border-b border-slate-200 pb-2">
            4. Retail Outlet Model &amp; Investment Details
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Preferred Retail Outlet Model *
              </label>
              <select
                name="preferredModel"
                value={form.preferredModel}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                {RETAIL_NETWORK_MODELS.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name} ({m.projectCost})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Approximate Investment Capacity *
              </label>
              <select
                name="investmentCapacity"
                value={form.investmentCapacity}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option>₹1.5 – ₹2 Cr</option>
                <option>₹2 Cr – ₹3 Cr</option>
                <option>Above ₹3 Cr</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Financing Requirement
              </label>
              <select
                name="financingRequirement"
                value={form.financingRequirement}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option>70%–80% Bank / NBFC Loan Support Needed</option>
                <option>Self-Funded (100% Equity)</option>
                <option>Partial Loan Required</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1">
                Preferred Contact Time
              </label>
              <select
                name="preferredContactTime"
                value={form.preferredContactTime}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white"
              >
                <option>10:00 AM – 2:00 PM</option>
                <option>2:00 PM – 6:00 PM</option>
                <option>Anytime (Mon – Sat)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 5: Supporting Documents Upload */}
        <div className="space-y-4">
          <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-[#168477] border-b border-slate-200 pb-2">
            5. Supporting Documents (PDF / JPG / PNG, max 10MB each)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { key: "identityProof", label: "Identity Proof (Aadhaar / PAN)" },
              { key: "addressProof", label: "Address Proof" },
              {
                key: "educationCertificate",
                label: "Educational Certificate (10th+)",
              },
              {
                key: "landDocument",
                label: "Land Ownership / Lease Document",
              },
              { key: "otherDocument", label: "Other Supporting Document" },
            ].map((doc) => (
              <div
                key={doc.key}
                className="border border-dashed border-slate-300 rounded p-3 bg-[#F4F7FA]"
              >
                <label className="block text-xs font-bold text-[#0B2545] mb-1.5 flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-[#168477]" />
                  <span>{doc.label}</span>
                </label>
                <input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) =>
                    handleFile(doc.key, e.target.files?.[0] || null)
                  }
                  className="w-full text-xs text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#0B2545] file:text-white"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Additional Details */}
        <div>
          <label className="block text-xs font-bold text-[#0B2545] mb-1">
            Message / Additional Details (Optional)
          </label>
          <textarea
            name="message"
            rows={3}
            value={form.message}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
            placeholder="Share highway traffic details, existing business background, or specific questions..."
          />
        </div>

        {/* Consent & Submit */}
        <div className="space-y-4">
          <label className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
              required
              className="mt-0.5 accent-[#168477] w-4 h-4 shrink-0"
            />
            <span>
              I hereby declare that the information provided is true and
              accurate to the best of my knowledge, and I consent to Biswan
              Retail Energy Pvt. Ltd. contacting me regarding this dealership
              application.
            </span>
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 bg-[#E5AC35] hover:bg-[#d49b26] disabled:opacity-60 text-[#0B2545] font-extrabold px-8 py-3.5 rounded-md text-sm sm:text-base transition-colors shadow-sm"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting Application...</span>
              </>
            ) : (
              <>
                <span>Submit Application EOI</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
