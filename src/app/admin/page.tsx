"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Lock, Search, Download, LogOut, FileText, ShieldAlert } from "lucide-react";
import type { DealershipApplication } from "@/lib/storage";

export default function AdminPage() {
  const [configured, setConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [applications, setApplications] = useState<DealershipApplication[]>([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const loadApplications = useCallback(async () => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (statusFilter !== "ALL") params.set("status", statusFilter);
    const res = await fetch(`/api/admin/applications?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setApplications(data.applications || []);
    }
  }, [query, statusFilter]);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((r) => r.json())
      .then((d) => {
        setConfigured(d.configured);
        setAuthenticated(d.authenticated);
        if (d.authenticated) loadApplications();
      })
      .finally(() => setLoading(false));
  }, [loadApplications]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch("/api/admin/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (res.ok) {
      setAuthenticated(true);
      setPassword("");
      loadApplications();
    } else {
      setAuthError(data.error || "Authentication failed");
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setApplications([]);
  };

  const handleStatusChange = async (
    refNumber: string,
    status: DealershipApplication["status"]
  ) => {
    const res = await fetch("/api/admin/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refNumber, status }),
    });
    if (res.ok) loadApplications();
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-sm text-slate-600">
        Loading Admin Portal...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="bg-[#F4F7FA] py-16 px-4">
        <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-md shadow-md overflow-hidden">
          <div className="bg-[#0B2545] text-white px-6 py-5 border-b-4 border-[#E5AC35] flex items-center gap-3">
            <Lock className="w-6 h-6 text-[#E5AC35]" />
            <div>
              <h1 className="font-heading font-bold text-lg">
                BISWAN ENERGY™ Admin Portal
              </h1>
              <p className="text-xs text-slate-300">
                Authorized Dealership Management Access
              </p>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {!configured && (
              <div className="bg-amber-50 border border-amber-300 text-amber-950 rounded p-3.5 text-xs flex items-start gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Set <code>ADMIN_PASSWORD</code> in <code>.env.local</code> to
                  enable administrator login.
                </span>
              </div>
            )}

            {authError && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2.5">
                {authError}
              </p>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0B2545] mb-1">
                  Administrator Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
                  placeholder="Enter admin password"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#0B2545] hover:bg-[#123B60] text-white font-bold py-2.5 rounded text-sm"
              >
                Sign In to Admin Portal
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F4F7FA] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-[#0B2545] text-white rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-2xl font-extrabold">
              Dealership Applications &amp; Portal Admin
            </h1>
            <p className="text-xs text-slate-300 mt-1">
              Total Applications: {applications.length}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/api/admin/applications?format=csv"
              className="inline-flex items-center gap-1.5 bg-[#168477] hover:bg-[#126d62] text-white text-xs font-bold px-4 py-2 rounded"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-4 py-2 rounded"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white border border-slate-200 rounded-md p-4 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Ref #, Name, Mobile, Email, State..."
              className="w-full border border-slate-300 rounded pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border border-slate-300 rounded px-3 py-2 text-sm bg-white"
          >
            <option value="ALL">All Statuses</option>
            <option value="Submitted">Submitted</option>
            <option value="Under Review">Under Review</option>
            <option value="Site Survey Scheduled">Site Survey Scheduled</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <button
            type="button"
            onClick={loadApplications}
            className="bg-[#0B2545] text-white font-bold px-5 py-2 rounded text-sm"
          >
            Filter
          </button>
        </div>

        {/* Applications Table */}
        <div className="bg-white border border-slate-200 rounded-md overflow-x-auto shadow-xs">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="bg-[#123B60] text-white text-xs">
                <th className="py-3 px-4">Ref Number</th>
                <th className="py-3 px-4">Applicant</th>
                <th className="py-3 px-4">Model &amp; Site</th>
                <th className="py-3 px-4">Documents</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {applications.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app.refNumber} className="hover:bg-[#F4F7FA]">
                    <td className="py-3 px-4 font-bold text-[#0B2545]">
                      <div>{app.refNumber}</div>
                      <div className="text-[11px] font-normal text-slate-500">
                        {new Date(app.createdAt).toLocaleDateString("en-IN")}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#0B2545]">
                        {app.fullName}
                      </div>
                      <div className="text-xs text-slate-600">
                        {app.mobile} • {app.email}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-semibold text-[#168477]">
                        {app.preferredModel}
                      </div>
                      <div className="text-xs text-slate-600">
                        {app.siteLocation}, {app.district}, {app.siteState}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(app.documents || {}).map(([k, fname]) => (
                          <a
                            key={k}
                            href={`/api/admin/applications?ref=${encodeURIComponent(
                              app.refNumber
                            )}&file=${encodeURIComponent(fname)}`}
                            className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[11px] font-medium text-[#0B2545]"
                          >
                            <FileText className="w-3 h-3" />
                            <span>{k}</span>
                          </a>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          handleStatusChange(
                            app.refNumber,
                            e.target.value as DealershipApplication["status"]
                          )
                        }
                        className="border border-slate-300 rounded px-2.5 py-1.5 text-xs font-semibold bg-white"
                      >
                        <option value="Submitted">Submitted</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Site Survey Scheduled">
                          Site Survey Scheduled
                        </option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
