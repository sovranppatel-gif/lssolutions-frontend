"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  AlertCircle,
  Info,
  Loader2,
  Mail,
  Phone,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/common/WhatsAppButton";
import { COMPANY } from "@/data/company";
import {
  BUDGET_OPTIONS,
  CONTACT_METHODS,
  SERVICE_INQUIRY_OPTIONS,
  buildEnquirySummaryText,
  enquirySchema,
  submitEnquiry,
} from "@/lib/contact";
import { cn, formatPhoneHref, formatWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/common/Button";

export function ContactForm({ defaultService = "" }) {
  const [submissionState, setSubmissionState] = useState(null);

  const initialService = SERVICE_INQUIRY_OPTIONS.includes(defaultService)
    ? defaultService
    : "";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullName: "",
      company: "",
      phone: "",
      email: "",
      service: initialService,
      budget: "",
      projectDetails: "",
      preferredContact: "Phone",
    },
  });

  const onSubmit = async (values) => {
    setSubmissionState(null);
    const result = await submitEnquiry(values);
    setSubmissionState(result);
    if (result.ok) {
      reset();
    }
  };

  const preparedSummary = submissionState?.preparedData
    ? buildEnquirySummaryText(submissionState.preparedData)
    : "";

  const mailtoHref = submissionState?.preparedData
    ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(
        `Project Enquiry: ${submissionState.preparedData.service} — ${submissionState.preparedData.company}`
      )}&body=${encodeURIComponent(preparedSummary)}`
    : `mailto:${COMPANY.email}`;

  const whatsappHref = submissionState?.preparedData
    ? formatWhatsAppUrl(COMPANY.whatsappNumber, preparedSummary)
    : formatWhatsAppUrl(COMPANY.whatsappNumber);

  const inputBase =
    "w-full bg-offwhite/60 border border-navy/15 rounded-sm px-4 py-3 text-sm text-navy placeholder:text-muted/80 focus:outline-none focus:bg-white focus:border-gold transition-colors";

  return (
    <div className="bg-white border border-navy/10 rounded-sm p-6 sm:p-10 shadow-[0_24px_48px_-30px_rgba(11,23,48,0.18)]">
      <div className="mb-8 pb-6 border-b border-navy/10">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gold">
          Project Brief
        </span>
        <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-navy tracking-tight">
          Tell Us About Your Campaign or Brand Goals
        </h2>
        <p className="mt-2 text-sm text-muted">
          Share your requirements below. Fields marked with * are required.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Full Name */}
          <div>
            <label
              htmlFor="fullName"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="Your full name"
              aria-invalid={errors.fullName ? "true" : "false"}
              className={cn(inputBase, errors.fullName && "border-red-600")}
              {...register("fullName")}
            />
            {errors.fullName && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Company / Organization */}
          <div>
            <label
              htmlFor="company"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Company / Organization *
            </label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              placeholder="Business, institution, or campaign name"
              aria-invalid={errors.company ? "true" : "false"}
              className={cn(inputBase, errors.company && "border-red-600")}
              {...register("company")}
            />
            {errors.company && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.company.message}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Phone Number *
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98XXX XXXXX"
              aria-invalid={errors.phone ? "true" : "false"}
              className={cn(inputBase, errors.phone && "border-red-600")}
              {...register("phone")}
            />
            {errors.phone && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@organization.com"
              aria-invalid={errors.email ? "true" : "false"}
              className={cn(inputBase, errors.email && "border-red-600")}
              {...register("email")}
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Service Interested In */}
          <div>
            <label
              htmlFor="service"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Service Interested In *
            </label>
            <select
              id="service"
              aria-invalid={errors.service ? "true" : "false"}
              className={cn(inputBase, errors.service && "border-red-600")}
              {...register("service")}
            >
              <option value="">Select a service...</option>
              {SERVICE_INQUIRY_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.service.message}
              </p>
            )}
          </div>

          {/* Project Budget (Optional) */}
          <div>
            <label
              htmlFor="budget"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
            >
              Project Budget <span className="text-muted font-normal">(Optional)</span>
            </label>
            <select id="budget" className={inputBase} {...register("budget")}>
              <option value="">Select an indicative range...</option>
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferred Contact Method */}
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2.5">
            Preferred Contact Method *
          </span>
          <div className="grid grid-cols-3 gap-3">
            {CONTACT_METHODS.map((method) => (
              <label
                key={method}
                className="relative flex items-center justify-center gap-2 border border-navy/15 rounded-sm py-2.5 px-3 text-xs sm:text-sm font-medium text-navy cursor-pointer hover:border-gold has-[:checked]:bg-navy has-[:checked]:text-champagne has-[:checked]:border-navy transition-colors"
              >
                <input
                  type="radio"
                  value={method}
                  className="sr-only"
                  {...register("preferredContact")}
                />
                <span>{method}</span>
              </label>
            ))}
          </div>
          {errors.preferredContact && (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.preferredContact.message}
            </p>
          )}
        </div>

        {/* Project Details */}
        <div>
          <label
            htmlFor="projectDetails"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-navy mb-2"
          >
            Project Details *
          </label>
          <textarea
            id="projectDetails"
            rows={5}
            placeholder="Describe your target geography, campaign timeline, deliverables, or objectives..."
            aria-invalid={errors.projectDetails ? "true" : "false"}
            className={cn(inputBase, "resize-y", errors.projectDetails && "border-red-600")}
            {...register("projectDetails")}
          />
          {errors.projectDetails && (
            <p className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.projectDetails.message}
            </p>
          )}
        </div>

        {/* Status Feedback */}
        {submissionState && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "rounded-sm p-5 border text-sm space-y-4",
              submissionState.status === "submitted" &&
                "bg-emerald-50 border-emerald-200 text-emerald-950",
              submissionState.status === "unconfigured" &&
                "bg-offwhite border-gold/60 text-navy",
              submissionState.status === "error" &&
                "bg-red-50 border-red-200 text-red-950"
            )}
          >
            <div className="flex items-start gap-3">
              {submissionState.status === "submitted" && (
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              )}
              {submissionState.status === "unconfigured" && (
                <Info className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              )}
              {submissionState.status === "error" && (
                <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" />
              )}
              <div>
                <p className="font-semibold">
                  {submissionState.status === "submitted"
                    ? "Enquiry Submitted"
                    : submissionState.status === "unconfigured"
                    ? "Ready to Send Directly"
                    : "Submission Could Not Complete"}
                </p>
                <p className="mt-1 text-xs sm:text-sm opacity-90 leading-relaxed">
                  {submissionState.message}
                </p>
              </div>
            </div>

            {submissionState.status !== "submitted" && (
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-navy text-champagne text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-sm hover:bg-navy-light transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Send Brief via WhatsApp</span>
                </a>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 bg-white border border-navy/25 text-navy text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-sm hover:border-gold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-gold" />
                  <span>Send via Email</span>
                </a>
                <a
                  href={formatPhoneHref(COMPANY.phoneRaw)}
                  className="inline-flex items-center gap-2 bg-white border border-navy/25 text-navy text-xs font-semibold uppercase tracking-[0.12em] px-4 py-2.5 rounded-sm hover:border-gold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-gold" />
                  <span>Call {COMPANY.phoneDisplay}</span>
                </a>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={isSubmitting}
            className="w-full sm:w-auto"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Validating & Processing...</span>
              </span>
            ) : (
              "Submit Project Enquiry"
            )}
          </Button>
          <p className="text-xs text-muted">
            Direct desk:{" "}
            <a
              href={formatPhoneHref(COMPANY.phoneRaw)}
              className="text-navy font-medium hover:text-gold"
            >
              {COMPANY.phoneDisplay}
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
