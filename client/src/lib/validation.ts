import { z } from "zod";

export const registrationSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  countryCode: z.string().min(2, "Select a country code."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(15, "Phone number looks too long."),
  preferredProgramme: z.string().min(1, "Please select a programme."),
  preferredBatch: z.string().optional(),
  previousExperience: z.string().optional(),
  message: z.string().max(1000, "Message must be under 1,000 characters.").optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please confirm privacy and registration consent to continue.",
  }),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;

export const enquirySchema = z.object({
  enquiryType: z.enum(["general", "course"]),
  fullName: z.string().trim().min(2, "Please enter your full name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z.string().trim().optional(),
  courseSlug: z.string().optional(),
  message: z.string().trim().min(10, "Please share a brief message (at least 10 characters)."),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please agree to be contacted regarding your enquiry.",
  }),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
