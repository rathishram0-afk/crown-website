"use client";

import React, { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { DEMO_SERVICES } from "@/lib/data/demo-data";
import { CONFIRMED_LOCATIONS } from "@/lib/data/locations";
import { getLocationLabel } from "@/lib/utils/locationDisplay";
import { enquirySchema, EnquiryFormValues } from "@/lib/validations/enquiry";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service");
  // ?location= carries a site slug (or an existing label); resolve it to the public label.
  const locationParam = searchParams.get("location");
  const initialSite = locationParam
    ? CONFIRMED_LOCATIONS.find(
        (l) => l.slug === locationParam || getLocationLabel(l) === locationParam
      )
    : undefined;
  const initialLocation = initialSite ? getLocationLabel(initialSite) : null;

  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [demoModeNotice, setDemoModeNotice] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      full_name: "",
      company_name: "",
      phone: "",
      email: "",
      service_names: initialService ? [initialService] : [],
      preferred_locations: initialLocation ? [initialLocation] : [],
      start_date: "",
      duration: "1 Month",
      budget: "",
      requirements: "",
    },
  });

  const selectedServices = watch("service_names") || [];
  const selectedLocations = watch("preferred_locations") || [];

  const toggleItem = (
    field: "service_names" | "preferred_locations",
    value: string
  ) => {
    const current =
      field === "service_names" ? selectedServices : selectedLocations;
    const exists = current.includes(value);
    const updated = exists
      ? current.filter((item) => item !== value)
      : [...current, value];
    setValue(field, updated, { shouldValidate: true });
  };

  const onSubmit = async (data: EnquiryFormValues) => {
    setSubmitError(null);

    if (!isSupabaseConfigured()) {
      setDemoModeNotice(true);
      setSubmitted(true);
      return;
    }

    const supabase = createClient();
    if (!supabase) {
      setSubmitError("Supabase client could not be initialized.");
      return;
    }

    const { error } = await supabase.from("enquiries").insert([
      {
        full_name: data.full_name,
        company_name: data.company_name,
        phone: data.phone,
        email: data.email,
        service_names: data.service_names,
        preferred_locations: data.preferred_locations || [],
        start_date: data.start_date,
        duration: data.duration,
        budget: data.budget || null,
        requirements: data.requirements || null,
        status: "New",
      },
    ]);

    if (error) {
      setSubmitError(error.message);
      return;
    }

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="glass-card rounded-3xl p-10 max-w-2xl mx-auto text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#D4A23A]/20 text-[#A7741C] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="font-display font-extrabold text-3xl text-[#2A1A12]">
          Enquiry Received
        </h2>
        <p className="text-base text-[#5C4636]">
          Thank you for reaching out to CROWNEDIA. Our Chennai media planning
          team will review your requirements and get back to you shortly.
        </p>
        {demoModeNotice && (
          <p className="text-xs bg-[#111827] text-[#FFFDF8] px-4 py-2.5 rounded-xl">
            Demo mode: Supabase environment variables are not configured yet, so
            this form validated locally without writing to a remote database.
          </p>
        )}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card rounded-3xl p-6 sm:p-10 space-y-8"
      noValidate
    >
      {submitError && (
        <div className="flex items-center gap-2.5 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {/* Contact Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Full Name *
          </label>
          <input
            {...register("full_name")}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          />
          {errors.full_name && (
            <p className="text-xs text-red-600">{errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Company Name *
          </label>
          <input
            {...register("company_name")}
            placeholder="Brand or company name"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          />
          {errors.company_name && (
            <p className="text-xs text-red-600">
              {errors.company_name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Phone Number *
          </label>
          <input
            {...register("phone")}
            placeholder="+91 98400 00000"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Email Address *
          </label>
          <input
            type="email"
            {...register("email")}
            placeholder="you@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Services Multi-select */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
          Advertising Services * (Select one or more)
        </label>
        <div className="flex flex-wrap gap-2">
          {DEMO_SERVICES.map((srv) => {
            const active = selectedServices.includes(srv.title);
            return (
              <button
                key={srv.id}
                type="button"
                onClick={() => toggleItem("service_names", srv.title)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#541C2D] text-white border-[#541C2D]"
                    : "bg-white/70 text-[#241A1E] border-[#B9955B]/35 hover:border-[#541C2D]"
                }`}
              >
                {srv.title}
              </button>
            );
          })}
        </div>
        {errors.service_names && (
          <p className="text-xs text-red-600">{errors.service_names.message}</p>
        )}
      </div>

      {/* Preferred Locations Multi-select */}
      <div className="space-y-2.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
          Preferred Locations (Optional)
        </label>
        <div className="flex flex-wrap gap-2">
          {CONFIRMED_LOCATIONS.map((loc) => {
            const label = getLocationLabel(loc);
            const active = selectedLocations.includes(label);
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => toggleItem("preferred_locations", label)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#2A1A12] text-[#FFFDF8] border-[#2A1A12]"
                    : "bg-white/60 text-[#2A1A12] border-[#2A1A12]/15 hover:border-[#2A1A12]"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Campaign Schedule & Budget */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Campaign Start Date *
          </label>
          <input
            type="date"
            {...register("start_date")}
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          />
          {errors.start_date && (
            <p className="text-xs text-red-600">{errors.start_date.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Campaign Duration *
          </label>
          <select
            {...register("duration")}
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          >
            <option value="15 Days">15 Days</option>
            <option value="1 Month">1 Month</option>
            <option value="3 Months">3 Months</option>
            <option value="6 Months">6 Months</option>
            <option value="12 Months">12 Months</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
            Estimated Budget (Optional)
          </label>
          <input
            {...register("budget")}
            placeholder="e.g. ₹2L – ₹5L"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-xs font-bold uppercase tracking-wider text-[#5C4636]">
          Additional Requirements
        </label>
        <textarea
          rows={4}
          {...register("requirements")}
          placeholder="Share target audience, preferred sizes, or any specific instructions..."
          className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#2A1A12]/15 focus:outline-none focus:border-[#D4A23A]"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center gap-2 glossy-gold-btn disabled:opacity-60 px-8 py-4 rounded-full font-bold text-base cursor-pointer"
      >
        <Send className="w-4 h-4" />
        {isSubmitting ? "Submitting..." : "Submit Campaign Enquiry"}
      </button>
    </form>
  );
}

export default function QuotePage() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-14 space-y-10">
      <div className="max-w-3xl space-y-4">
        <span className="inline-block px-4 py-1.5 rounded-full glass-card text-xs font-bold uppercase tracking-[0.14em] text-[#A7741C]">
          Campaign Enquiry
        </span>
        <h1 className="font-display font-black text-[clamp(38px,5vw,72px)] leading-[0.94] tracking-[-0.03em] uppercase text-[#2A1A12]">
          Get a{" "}
          <span className="font-serif-accent italic font-normal normal-case text-[#A7741C]">
            quote.
          </span>
        </h1>
        <p className="text-lg text-[#5C4636]">
          Select your preferred advertising formats and Chennai locations to
          receive availability and rate cards.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="glass-card rounded-3xl p-10 text-center text-sm text-[#5C4636]">
            Loading enquiry form...
          </div>
        }
      >
        <QuoteFormInner />
      </Suspense>
    </div>
  );
}
