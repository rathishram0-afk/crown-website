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
        <div className="w-14 h-14 rounded-full bg-[#B9955B]/20 text-[#7A5C2E] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h2 className="font-display font-extrabold text-3xl text-[#241A1E]">
          Enquiry Received
        </h2>
        <p className="text-base text-[#6E4E56]">
          Thank you for reaching out to CROWNEDIA. Our Chennai media planning
          team will review your requirements and get back to you shortly.
        </p>
        {demoModeNotice && (
          <p className="text-xs bg-[#281018] text-[#FFFFFF] px-4 py-2.5 rounded-xl">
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
          <label htmlFor="q-full_name" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Full Name *
          </label>
          <input id="q-full_name"
            {...register("full_name")}
            maxLength={120}
            placeholder="Your full name"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          />
          {errors.full_name && (
            <p className="text-xs text-red-600">{errors.full_name.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="q-company_name" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Company Name *
          </label>
          <input id="q-company_name"
            {...register("company_name")}
            maxLength={160}
            placeholder="Brand or company name"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          />
          {errors.company_name && (
            <p className="text-xs text-red-600">
              {errors.company_name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="q-phone" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Phone Number *
          </label>
          <input id="q-phone"
            {...register("phone")}
            maxLength={20}
            placeholder="+91 98400 00000"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          />
          {errors.phone && (
            <p className="text-xs text-red-600">{errors.phone.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="q-email" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Email Address *
          </label>
          <input id="q-email"
            type="email"
            {...register("email")}
            maxLength={254}
            placeholder="you@company.com"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          />
          {errors.email && (
            <p className="text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Services Multi-select */}
      <div className="space-y-2.5">
        <p id="q-group-0" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
          Advertising Services * (Select one or more)
        </p>
        <div role="group" aria-labelledby="q-group-0" className="flex flex-wrap gap-2">
          {DEMO_SERVICES.map((srv) => {
            const active = selectedServices.includes(srv.title);
            return (
              <button
                key={srv.id}
                type="button"
                aria-pressed={active}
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
        <p id="q-group-1" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
          Preferred Locations (Optional)
        </p>
        <div role="group" aria-labelledby="q-group-1" className="flex flex-wrap gap-2">
          {CONFIRMED_LOCATIONS.map((loc) => {
            const label = getLocationLabel(loc);
            const active = selectedLocations.includes(label);
            return (
              <button
                key={loc.id}
                type="button"
                aria-pressed={active}
                onClick={() => toggleItem("preferred_locations", label)}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#541C2D] text-white border-[#541C2D]"
                    : "bg-white/60 text-[#241A1E] border-[#241A1E]/15 hover:border-[#241A1E]"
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
          <label htmlFor="q-start_date" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Campaign Start Date *
          </label>
          <input id="q-start_date"
            type="date"
            {...register("start_date")}
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          />
          {errors.start_date && (
            <p className="text-xs text-red-600">{errors.start_date.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="q-duration" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Campaign Duration *
          </label>
          <select id="q-duration"
            {...register("duration")}
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          >
            <option value="15 Days">15 Days</option>
            <option value="1 Month">1 Month</option>
            <option value="3 Months">3 Months</option>
            <option value="6 Months">6 Months</option>
            <option value="12 Months">12 Months</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="q-budget" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
            Estimated Budget (Optional)
          </label>
          <input id="q-budget"
            {...register("budget")}
            maxLength={60}
            placeholder="e.g. ₹2L – ₹5L"
            className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
          />
          {errors.budget && (
            <p className="text-xs text-red-600">{errors.budget.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="q-requirements" className="block text-xs font-bold uppercase tracking-wider text-[#6E4E56]">
          Additional Requirements
        </label>
        <textarea id="q-requirements"
          rows={4}
          {...register("requirements")}
            maxLength={2000}
          placeholder="Share target audience, preferred sizes, or any specific instructions..."
          className="w-full px-4 py-3 rounded-xl bg-white/80 border border-[#241A1E]/15 focus:outline-none focus:border-[#B9955B]"
        />
        {errors.requirements && (
          <p className="text-xs text-red-600">{errors.requirements.message}</p>
        )}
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
        <span className="inline-block px-4 py-1.5 rounded-full glass-card text-xs font-bold uppercase tracking-[0.14em] text-[#7A5C2E]">
          Campaign Enquiry
        </span>
        <h1 className="font-display font-black text-[clamp(38px,5vw,72px)] leading-[0.94] tracking-[-0.03em] uppercase text-[#241A1E]">
          Get a{" "}
          <span className="font-serif-accent italic font-normal normal-case text-[#541C2D]">
            quote.
          </span>
        </h1>
        <p className="text-lg text-[#6E4E56]">
          Select your preferred advertising formats and Chennai locations to
          receive availability and rate cards.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="glass-card rounded-3xl p-10 text-center text-sm text-[#6E4E56]">
            Loading enquiry form...
          </div>
        }
      >
        <QuoteFormInner />
      </Suspense>
    </div>
  );
}
