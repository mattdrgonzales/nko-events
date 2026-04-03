import { z } from "zod";

export const quoteSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  phone: z.string().min(10, "Valid phone number is required").max(20),
  email: z.string().email("Valid email is required").max(255),
  services: z
    .array(z.string())
    .min(1, "Select at least one service"),
  event_address: z.string().min(1, "Event address is required").max(500),
  start_date: z.string().min(1, "Start date is required"),
  end_date: z.string().min(1, "End date is required"),
  time_frame: z.string().max(500).optional().default(""),
  message: z.string().max(2000).optional().default(""),
});

export type QuoteFormData = z.infer<typeof quoteSchema>;
