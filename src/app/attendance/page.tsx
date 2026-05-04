"use client";
// app/attendance/page.tsx

import { useCallback, useEffect, useState } from "react";
import type { AttendanceRecord, ESSLApiResponse } from "@/types/essl";

type FilterType = "today" | "month" | "custom";

// =============================================
// Stat Card
// =============================================
function StatCard({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: "blue" | "green" | "red" | "yellow";
}) {
  const colorMap = {
    blue: "bg-blue-50 text-blue-700 border-blue-200",
    green: "bg-green-50 text-green-700 border-green-200",
    red: "bg-red-50 text-red-700 border-red-200",
    yellow: "bg-yellow-50 text-yellow-700 border-yellow-200",
  };
  return (
    <div className={`rounded-xl border p-4 ${colorMap[color]}`}>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs mt-1 opacity-70">{label}</div>
    </div>
  );
}

// =============================================
// Status Badge
// =============================================
function StatusBadge({ status }: { status?: string }) {
  const s = status?.toUpperCase() || "";
  const config: Record<string, { bg: string; text: string; label: string }> = {
    P: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Present" },
    A: { bg: "bg-rose-100", text: "text-rose-700", label: "Absent" },
    "½P": { bg: "bg-amber-100", text: "text-amber-700", label: "Half Day" },
    PRESENT: { bg: "bg-emerald-100", text: "text-emerald-700", label: "Present" },
    ABSENT: { bg: "bg-rose-100", text: "text-rose-700", label: "Absent" },
    "MISSING OUT": { bg: "bg-slate-100", text: "text-slate-600", label: "No Checkout" },
  };

  const c = config[s] || { bg: "bg-gray-100", text: "text-gray-600", label: s || "—" };

  return (
    <span
      className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border border-white/20 shadow-sm ${c.bg} ${c.text}`}
    >
      {c.label}
    </span>
  );
}

// =============================================
// Main Page
// =============================================
export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>("today");
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [search, setSearch] = useState<string>("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      let url = "/api/essl/attendance";

      if (filter === "today") {
        url += "?today=true";
      } else if (filter === "month") {
        url += "?month=true";
      } else if (filter === "custom" && fromDate && toDate) {
        url += `?from=${fromDate}&to=${toDate}`;
      } else {
        url += "?today=true";
      }

      const res = await fetch(url);
      const json: ESSLApiResponse<AttendanceRecord[]> = await res.json();

      if (json.success && json.data) {
        setRecords(json.data);
      } else {
        setError(json.error ?? "Kuch galat ho gaya");
      }
    } catch (err) {
      setError(`Server error: ${(err as Error).message}`);
    } finally {
      setLoading(false);
    }
  }, [filter, fromDate, toDate]);

  useEffect(() => {
    if (mounted && filter !== "custom") fetchData();
  }, [mounted, filter, fetchData]);

  // Search filter
  const filtered = records.filter((r) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      r.EmployeeName?.toLowerCase().includes(q) ||
      r.UserId?.toLowerCase().includes(q)
    );
  });

  // Stats
  const presentCount = records.filter(
    (r) => r.Status === "P" || r.Status === "Present" || r.Status === "½P",
  ).length;
  const absentCount = records.filter(
    (r) => r.Status === "A" || r.Status === "Absent",
  ).length;
  const halfDayCount = records.filter(
    (r) => r.Status === "½P",
  ).length;

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Nav */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Attendance</h1>
            <p className="text-xs text-gray-400 mt-0.5">
              eSSL eTimeTrackLite — Live Data
            </p>
          </div>
          <button
            onClick={fetchData}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <span className={loading ? "animate-spin" : ""}>↻</span>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Total Records" value={records.length} color="blue" />
          <StatCard label="Present" value={presentCount} color="green" />
          <StatCard label="Absent" value={absentCount} color="red" />
          <StatCard label="Half Day" value={halfDayCount} color="yellow" />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 flex flex-wrap gap-3 items-end">
          {/* Date filter buttons */}
          <div className="flex gap-2">
            {(["today", "month", "custom"] as FilterType[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
              >
                {f === "today" ? "Today" : f === "month" ? "This Month" : "Custom"}
              </button>
            ))}
          </div>

          {/* Custom date inputs */}
          {filter === "custom" && (
            <div className="flex gap-3 items-end flex-wrap">
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Se (From)
                </label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Tak (To)
                </label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={fetchData}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700"
              >
                Search
              </button>
            </div>
          )}

          {/* Search box */}
          <div className="ml-auto">
            <input
              type="text"
              placeholder="Employee name ya code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white flex items-center justify-between">
            <h2 className="font-semibold text-blue-900 text-base">
              Attendance Logs{" "}
              <span className="text-blue-500 font-normal text-sm">
                ({filtered.length} records)
              </span>
            </h2>
          </div>

          {loading ? (
            <div className="py-16 text-center text-gray-400 text-sm">
              <span className="animate-pulse">Loading data...</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center text-gray-400 text-sm">
              No records found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#f0f4f8] text-[#475569] border-b border-gray-200">
                  <tr className="text-xs uppercase tracking-wider font-semibold">
                    <th className="px-6 py-4">Emp Code</th>
                    <th className="px-6 py-4">Emp Name</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">InTime</th>
                    <th className="px-6 py-4">OutTime</th>
                    <th className="px-6 py-4">Duration</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map((record, i) => (
                    <tr key={i} className="hover:bg-blue-50/50 transition-colors group">
                      <td className="px-6 py-3 font-mono text-gray-600 text-xs group-hover:text-blue-700">
                        {record.UserId ?? "—"}
                      </td>
                      <td className="px-6 py-3 font-medium text-gray-900">
                        {record.EmployeeName === `User ${record.UserId}` ? (
                          <span className="text-gray-400 italic font-normal">Not Mapped</span>
                        ) : (
                          record.EmployeeName ?? "—"
                        )}
                      </td>
                      <td className="px-6 py-3 text-gray-600">
                        {record.LogDate ?? "—"}
                      </td>
                      <td className="px-6 py-3 font-semibold text-emerald-600">
                        {record.PunchIn ?? "—"}
                      </td>
                      <td className="px-6 py-3 font-semibold text-rose-500">
                        {record.PunchOut ? (
                          record.PunchOut
                        ) : (
                          <span className="text-gray-400 font-normal italic text-xs">No Checkout</span>
                        )}
                      </td>
                      <td className="px-6 py-3 text-gray-700 font-mono text-xs bg-gray-50/50 group-hover:bg-transparent">
                        {record.WorkingHours ?? "0h 0m"}
                      </td>
                      <td className="px-6 py-3 text-gray-500 text-xs truncate max-w-[120px]" title={record.Location}>
                        {record.Location ?? "—"}
                      </td>
                      <td className="px-6 py-3">
                        <StatusBadge
                          status={record.Status}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Debug: pehla record ka structure dekho */}
        {records.length > 0 && (
          <details className="text-xs">
            <summary className="text-gray-400 cursor-pointer hover:text-gray-600 select-none">
              Raw response structure (debugging ke liye)
            </summary>
            <pre className="mt-2 bg-gray-900 text-green-400 p-4 rounded-xl overflow-auto max-h-60">
              {JSON.stringify(records[0], null, 2)}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
