import { z } from "zod";

export const enquirySchema = z.object({
  full_name: z.string().min(2, "Please enter your full name"),
  company_name: z.string().min(2, "Please enter your company or brand name"),
  phone: z
    .string()
    .min(8, "Please enter a valid phone number")
    .max(20, "Phone number is too long"),
  email: z.string().email("Please enter a valid email address"),
  service_names: z
    .array(z.string())
    .min(1, "Select at least one advertising service"),
  preferred_locations: z.array(z.string()).optional(),
  start_date: z.string().min(1, "Please select a preferred start date"),
  duration: z.string().min(1, "Please select a campaign duration"),
  budget: z.string().optional(),
  requirements: z.string().optional(),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;
