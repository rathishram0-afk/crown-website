"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  MapPin,
  Briefcase,
  MessageSquare,
  FolderKanban,
  Settings,
  ArrowLeft,
  Plus,
  Upload,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  DEMO_CAMPAIGNS,
  DEMO_ENQUIRIES,
  DEMO_LOCATIONS,
  DEMO_SERVICES,
} from "@/lib/data/demo-data";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { EnquiryStatus } from "@/types/database";

type AdminTab =
  | "overview"
  | "locations"
  | "services"
  | "enquiries"
  | "campaigns"
  | "settings";

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "Contacted",
  "In Discussion",
  "Quotation Sent",
  "Converted",
  "Closed",
];

export default function AdminDashboardPage() {
  const [tab, setTab] = useState<AdminTab>("overview");
  const [locations, setLocations] = useState(DEMO_LOCATIONS);
  const [services, setServices] = useState(DEMO_SERVICES);
  const [enquiries, setEnquiries] = useState(DEMO_ENQUIRIES);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const supabaseReady = isSupabaseConfigured();

  const availableCount = locations.filter(
    (l) => l.availability === "Available"
  ).length;
  const bookedCount = locations.filter(
    (l) => l.availability === "Booked"
  ).length;

  const filteredEnquiries = enquiries.filter((e) => {
    if (statusFilter !== "All" && e.status !== statusFilter) return false;
    if (
      searchQuery &&
      !e.full_name.toLowerCase().includes(searchQuery.toLowerCase()) &&
      !e.company_name.toLowerCase().includes(searchQuery.toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const toggleLocationAvailability = (id: string) => {
    setLocations((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              availability:
                l.availability === "Available" ? "Booked" : "Available",
            }
          : l
      )
    );
  };

  const toggleServicePublished = (id: string) => {
    setServices((prev) =>
      prev.map((s) =>
        s.id === id ? { ...s, is_published: !s.is_published } : s
      )
    );
  };

  const updateEnquiryStatus = (id: string, status: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status } : e))
    );
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    {
      id: "overview",
      label: "Overview",
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: "locations",
      label: "Locations",
      icon: <MapPin className="w-4 h-4" />,
    },
    {
      id: "services",
      label: "Services",
      icon: <Briefcase className="w-4 h-4" />,
    },
    {
      id: "enquiries",
      label: "Enquiries",
      icon: <MessageSquare className="w-4 h-4" />,
    },
    {
      id: "campaigns",
      label: "Campaigns",
      icon: <FolderKanban className="w-4 h-4" />,
    },
    {
      id: "settings",
      label: "Settings",
      icon: <Settings className="w-4 h-4" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#241A1E] flex flex-col lg:flex-row">
      {/* Deep Burgundy Glossy Sidebar */}
      <aside className="w-full lg:w-64 glossy-burgundy-panel text-white p-6 flex flex-col justify-between shrink-0 border-r border-[#D6B46E]/20">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-display font-bold text-lg tracking-[0.12em] text-[#D6B46E]">
                CROWNEDIA
              </span>
              <span className="block text-[10px] text-white/60 uppercase tracking-[0.16em]">
                Admin Dashboard
              </span>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? "glossy-gold-btn"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <Link
          href="/"
          className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold text-white/70 hover:text-[#D6B46E] pt-6 border-t border-white/10"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Public Website
        </Link>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-5 sm:p-8 lg:p-10 space-y-6 overflow-x-hidden">
        {/* Config Banner */}
        {!supabaseReady && (
          <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#281018] text-[#FFFFFF] text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#D6B46E] shrink-0" />
              <span>
                <strong>Local Demo Mode:</strong> Supabase credentials are not
                configured in <code>.env.local</code>. Changes below update
                local state only.
              </span>
            </div>
            <Link
              href="/"
              className="lg:hidden text-[#D6B46E] font-bold shrink-0"
            >
              Site
            </Link>
          </div>
        )}

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <h1 className="font-display font-black text-2xl sm:text-3xl uppercase">
              Dashboard Overview
            </h1>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm">
                <span className="text-xs font-bold uppercase text-[#5E5E5E]">
                  Total Locations
                </span>
                <span className="block font-display font-black text-3xl mt-1">
                  {locations.length}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm">
                <span className="text-xs font-bold uppercase text-[#5E5E5E]">
                  Available
                </span>
                <span className="block font-display font-black text-3xl mt-1 text-[#7A5C2E]">
                  {availableCount}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm">
                <span className="text-xs font-bold uppercase text-[#5E5E5E]">
                  Booked
                </span>
                <span className="block font-display font-black text-3xl mt-1">
                  {bookedCount}
                </span>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm">
                <span className="text-xs font-bold uppercase text-[#5E5E5E]">
                  Total Enquiries
                </span>
                <span className="block font-display font-black text-3xl mt-1">
                  {enquiries.length}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm space-y-4">
                <h2 className="font-display font-bold text-lg">
                  Recent Enquiries
                </h2>
                <div className="space-y-3">
                  {enquiries.map((e) => (
                    <div
                      key={e.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F7F5F0]"
                    >
                      <div>
                        <p className="font-bold text-sm">{e.full_name}</p>
                        <p className="text-xs text-[#5E5E5E]">
                          {e.company_name} · {e.service_names.join(", ")}
                        </p>
                      </div>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-[#D6B46E]/20 text-[#281018]">
                        {e.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm space-y-4">
                <h2 className="font-display font-bold text-lg">
                  Inventory Snapshot
                </h2>
                <div className="space-y-3">
                  {locations.slice(0, 4).map((l) => (
                    <div
                      key={l.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F7F5F0]"
                    >
                      <div>
                        <p className="font-bold text-sm">{l.name}</p>
                        <p className="text-xs text-[#5E5E5E]">
                          {l.area} · {l.format} · {l.dimensions}
                        </p>
                      </div>
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          l.availability === "Available"
                            ? "bg-[#D6B46E] text-[#281018]"
                            : "bg-black/10 text-[#281018]"
                        }`}
                      >
                        {l.availability}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LOCATIONS */}
        {tab === "locations" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="font-display font-black text-2xl sm:text-3xl uppercase">
                Locations Manager
              </h1>
              <div className="flex gap-2">
                <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-black/10 text-xs font-bold cursor-pointer hover:border-[#D6B46E]">
                  <Upload className="w-4 h-4" />
                  Import KML / CSV
                  <input type="file" accept=".kml,.csv" className="hidden" />
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const newLoc = {
                      ...DEMO_LOCATIONS[0],
                      id: `loc-${Date.now()}`,
                      slug: `new-site-${Date.now()}`,
                      name: `New Chennai Site #${locations.length + 1}`,
                      availability: "Available" as const,
                    };
                    setLocations([newLoc, ...locations]);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D6B46E] text-[#281018] text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Location
                </button>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-black/5 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F7F5F0] text-xs uppercase text-[#5E5E5E]">
                  <tr>
                    <th className="p-4">Site Name</th>
                    <th className="p-4">Area</th>
                    <th className="p-4">Format</th>
                    <th className="p-4">Dimensions</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {locations.map((loc) => (
                    <tr key={loc.id}>
                      <td className="p-4 font-bold">{loc.name}</td>
                      <td className="p-4">{loc.area}</td>
                      <td className="p-4">{loc.format}</td>
                      <td className="p-4">{loc.dimensions}</td>
                      <td className="p-4">
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            loc.availability === "Available"
                              ? "bg-[#D6B46E] text-[#281018]"
                              : "bg-black/10 text-[#281018]"
                          }`}
                        >
                          {loc.availability}
                        </span>
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => toggleLocationAvailability(loc.id)}
                          className="text-xs font-bold text-[#7A5C2E] hover:underline cursor-pointer"
                        >
                          Toggle Status
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SERVICES */}
        {tab === "services" && (
          <div className="space-y-6">
            <h1 className="font-display font-black text-2xl sm:text-3xl uppercase">
              Services ({services.length})
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase text-[#7A5C2E]">
                      {srv.category}
                    </span>
                    <h2 className="font-bold text-base mt-1">{srv.title}</h2>
                    <p className="text-xs text-[#5E5E5E] mt-1">
                      {srv.short_description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-black/5">
                    <span className="text-xs font-semibold flex items-center gap-1">
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          srv.is_published ? "text-green-600" : "text-gray-400"
                        }`}
                      />
                      {srv.is_published ? "Published" : "Hidden"}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleServicePublished(srv.id)}
                      className="text-xs font-bold text-[#7A5C2E] hover:underline cursor-pointer"
                    >
                      {srv.is_published ? "Unpublish" : "Publish"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h1 className="font-display font-black text-2xl sm:text-3xl uppercase">
                Enquiries
              </h1>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search customer..."
                  className="px-3.5 py-2 rounded-xl bg-white border border-black/10 text-sm"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-black/10 text-sm font-semibold"
                >
                  <option value="All">All Statuses</option>
                  {ENQUIRY_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-3">
              {filteredEnquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <p className="font-bold text-base">
                      {enq.full_name}{" "}
                      <span className="font-normal text-sm text-[#5E5E5E]">
                        ({enq.company_name})
                      </span>
                    </p>
                    <p className="text-xs text-[#5E5E5E]">
                      {enq.phone} · {enq.email} · {enq.duration}
                    </p>
                    <p className="text-xs text-[#281018]">
                      <strong>Services:</strong> {enq.service_names.join(", ")}
                    </p>
                  </div>

                  <select
                    value={enq.status}
                    onChange={(e) =>
                      updateEnquiryStatus(
                        enq.id,
                        e.target.value as EnquiryStatus
                      )
                    }
                    className="px-3 py-2 rounded-xl bg-[#F7F5F0] border border-black/10 text-xs font-bold"
                  >
                    {ENQUIRY_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CAMPAIGNS */}
        {tab === "campaigns" && (
          <div className="space-y-6">
            <h1 className="font-display font-black text-2xl sm:text-3xl uppercase">
              Portfolio Campaigns
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {DEMO_CAMPAIGNS.map((c) => (
                <div
                  key={c.id}
                  className="bg-white rounded-2xl p-5 border border-black/5 shadow-sm space-y-2"
                >
                  <span className="text-[11px] font-bold uppercase text-[#7A5C2E]">
                    {c.format}
                  </span>
                  <h2 className="font-bold text-base">{c.title}</h2>
                  <p className="text-xs text-[#5E5E5E]">{c.location_name}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <div className="bg-white rounded-2xl p-6 border border-black/5 shadow-sm max-w-2xl space-y-4">
            <h1 className="font-display font-black text-2xl uppercase">
              Platform Settings
            </h1>
            <p className="text-sm text-[#6E4E56]">
              Configure Supabase Authentication, PostgreSQL migrations, and
              Google Maps API keys in <code>.env.local</code>.
            </p>
            <div className="p-4 rounded-xl bg-[#F7F5F0] text-xs space-y-1">
              <p>
                <strong>Supabase Configured:</strong>{" "}
                {supabaseReady ? "Yes" : "No (Using Demo Data)"}
              </p>
              <p>
                <strong>Google Maps Key:</strong>{" "}
                {process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
                  ? "Configured"
                  : "Not Configured"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
