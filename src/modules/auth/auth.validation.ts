import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string({ error: "Name is required" }).min(2, "Name must be at least 2 characters"),
  email: z.email({ error: "Invalid email address" }),
  password: z.string({ error: "Password is required" }).min(6, "Password must be at least 6 characters"),
  role: z.enum(["attendee", "organizer"], { error: "Role must be attendee or organizer" }).optional(),
});

export const loginSchema = z.object({
  email: z.email({ error: "Invalid email address" }),
  password: z.string({ error: "Password is required" }).min(1, "Password is required"),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type LoginInput = z.infer<typeof loginSchema>;