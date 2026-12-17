import { z } from "zod";
import { COMPANY } from "@/data/company";

export const SERVICE_INQUIRY_OPTIONS = [
  "Complete 360° Media & Branding",
  "Digital Marketing",
  "Political Campaign Management",
  "Media & Advertising",
  "Outdoor Branding",
  "Creative Design & Video Production",
  "Research & Campaign Analytics",
  "Election War Room Services",
  "Social Media Trending",
];

export const BUDGET_OPTIONS = [
  "Prefer to discuss on call",
  "Under ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹10,00,000",
  "₹10,00,000+",
];

export const CONTACT_METHODS = ["Phone", "WhatsApp", "Email"];

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be under 100 characters."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company, brand, or organization name.")
    .max(120, "Organization name must be under 120 characters."),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, "");
        return digits.length >= 10 && digits.length <= 15;
      },
      { message: "Please enter a valid 10 to 15 digit phone number." }
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  service: z
    .string()
    .trim()
    .min(1, "Please select the service you are interested in."),
  budget: z.string().trim().optional().default(""),
  projectDetails: z
    .string()
    .trim()
    .min(15, "Please share a few details about your goals or timeline (at least 15 characters).")
    .max(2000, "Project details must be under 2000 characters."),
  preferredContact: z.enum(["Phone", "WhatsApp", "Email"], {
    errorMap: () => ({ message: "Please choose a preferred contact method." }),
  }),
});

export function buildEnquirySummaryText(data) {
  return [
    `New Project Enquiry — ${COMPANY.name}`,
    `Name: ${data.fullName}`,
    `Organization: ${data.company}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
    data.budget ? `Budget: ${data.budget}` : null,
    `Preferred Contact: ${data.preferredContact}`,
    `Project Details: ${data.projectDetails}`,
  ]
    .filter(Boolean)
    .join("\n");
}

/**
 * Configurable enquiry submission abstraction.
 * Sends to NEXT_PUBLIC_CONTACT_ENDPOINT when configured.
 * When no backend endpoint is configured, returns an explicit frontend-only
 * status instead of pretending data was persisted.
 */
export async function submitEnquiry(validatedData) {
  const endpoint = (process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "").trim();

  if (!endpoint) {
    return {
      ok: false,
      status: "unconfigured",
      message:
        "Your enquiry details have been validated. Automated server submission is not connected in this environment yet—please send your brief directly via WhatsApp, Email, or Phone below.",
      preparedData: validatedData,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...validatedData,
        submittedAt: new Date().toISOString(),
        source: "ls-solutions-website",
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: "error",
        message: `Unable to submit enquiry right now (server responded with ${response.status}). Please contact us directly by phone or email.`,
        preparedData: validatedData,
      };
    }

    return {
      ok: true,
      status: "submitted",
      message:
        "Thank you. Your project enquiry has been received by our team in Raipur. We will respond via your preferred contact method.",
      preparedData: validatedData,
    };
  } catch {
    return {
      ok: false,
      status: "error",
      message:
        "A network error prevented submission. Please reach out directly via WhatsApp, Email, or Phone.",
      preparedData: validatedData,
    };
  }
}
