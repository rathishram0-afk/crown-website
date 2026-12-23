import { z } from "zod";

// Length limits match the enquiries_field_lengths check in
// supabase/migrations/0002_security_hardening.sql.
export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(120, "Name is too long"),
  company_name: z
    .string()
    .trim()
    .min(2, "Please enter your company or brand name")
    .max(160, "Company name is too long"),
  phone: z
    .string()
    .trim()
    .min(8, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  email: z
    .string()
    .trim()
    .max(254, "Email is too long")
    .email("Please enter a valid email address"),
  service_names: z
    .array(z.string().max(80))
    .min(1, "Select at least one advertising service")
    .max(20),
  preferred_locations: z.array(z.string().max(120)).max(30).optional(),
  start_date: z.string().min(1, "Please select a preferred start date"),
  duration: z.string().min(1, "Please select a campaign duration").max(40),
  budget: z.string().max(60, "Budget is too long").optional(),
  requirements: z
    .string()
    .max(2000, "Please keep requirements under 2,000 characters")
    .optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
