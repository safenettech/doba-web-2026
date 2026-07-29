import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  mobile: z.string().trim().regex(/^\d{10}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email address"),
  address: z.string().trim().min(5, "Address is required"),
  state: z.string().trim().min(2, "State is required"),
  district: z.string().trim().min(2, "District is required"),
  pinCode: z.string().trim().regex(/^\d{6}$/, "Enter a valid 6-digit pincode"),
  businessType: z.string().trim().min(1, "Please select your business type"),
  message: z.string().trim().min(10, "Please share a short message"),
});

export type ContactSchema = z.infer<typeof contactSchema>;
