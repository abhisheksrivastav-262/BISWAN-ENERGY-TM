"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

export default function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Dealership & Site Evaluation");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, subject, message }),
      });
      if (res.ok) {
        setStatus("sent");
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="bg-emerald-50 border border-emerald-300 text-emerald-950 rounded-md p-6 flex items-start gap-3">
        <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
        <div>
          <h4 className="font-heading font-bold text-base">
            Enquiry Received
          </h4>
          <p className="text-sm mt-1">
            Thank you for contacting BISWAN ENERGY™. Our corporate help desk
            will respond shortly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-md p-6 shadow-xs space-y-4"
    >
      <h3 className="font-heading font-bold text-lg text-[#0B2545]">
        General Contact &amp; Corporate Enquiry
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          placeholder="Your Name *"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2 text-sm"
        />
        <input
          required
          placeholder="Phone Number *"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2 text-sm"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          required
          type="email"
          placeholder="Email Address *"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2 text-sm"
        />
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border border-slate-300 rounded px-3 py-2 text-sm bg-white"
        >
          <option>Dealership &amp; Site Evaluation</option>
          <option>Financing &amp; Investment Query</option>
          <option>Corporate Partnership</option>
          <option>Other Enquiry</option>
        </select>
      </div>
      <textarea
        required
        rows={3}
        placeholder="Your Message *"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
      />
      {status === "error" && (
        <p className="text-xs text-red-600">
          Failed to send enquiry. Please try again.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#123B60] text-white font-bold px-5 py-2.5 rounded text-sm"
      >
        <Send className="w-4 h-4" />
        <span>{status === "sending" ? "Sending..." : "Send Enquiry"}</span>
      </button>
    </form>
  );
}
