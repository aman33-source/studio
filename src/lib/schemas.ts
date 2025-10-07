import { z } from "zod";

export const complaintSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  place: z.string().min(2, {
    message: "Place must be at least 2 characters.",
  }),
  department: z.string({
    required_error: "Please select a department.",
  }).min(1, "Please select a department."),
  complaintType: z.string().min(5, {
    message: "Complaint type must be at least 5 characters.",
  }),
  description: z.string().min(10, {
    message: "Description must be at least 10 characters.",
  }),
  attachment: z.any().optional(),
});
